'use server'

import { createClient } from '@supabase/supabase-js'
import { revalidatePath } from 'next/cache'
import { headers } from 'next/headers'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Simple in-memory rate limit store
const rateLimitStore = new Map<string, number>();

export async function registerUser(formData: FormData) {
    // 1. Rate Limiting Check
    const headersList = await headers();
    const ip = headersList.get('x-forwarded-for') || 'unknown';
    const now = Date.now();
    const windowTime = 60 * 1000; // 1 minute cooldown

    const lastRequest = rateLimitStore.get(ip) || 0;

    if (now - lastRequest < windowTime) {
        return { error: 'Too many requests. Please wait a moment before trying again.' };
    }

    rateLimitStore.set(ip, now);

    const name = formData.get('name') as string
    const email = formData.get('email') as string
    const phone = formData.get('phone') as string
    const company = formData.get('company') as string
    const position = formData.get('position') as string

    if (!name || !email || !company || !position || !phone) {
        return { error: 'All fields are required' }
    }

    // Validate inputs
    const nameRegex = /^[a-zA-Z\s\-\']+$/;
    // Phone must be at least 10 characters and contain valid symbols (min +62 + 6 digits approx)
    const phoneRegex = /^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,8}$|^\+62\s?8[0-9]{2}[\s\-]?[0-9]{4}[\s\-]?[0-9]{3,5}$|^[0-9\+\-\(\)\s]{10,}$/;
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    // Company & Position: Allow letters, numbers, spaces, and common punctuation
    const textRegex = /^[a-zA-Z0-9\s\.,\-\'\&\(\)\/]+$/;

    if (!nameRegex.test(name)) {
        return { error: 'Invalid name format. Only letters, spaces, hyphens, and apostrophes are allowed.' };
    }

    if (!emailRegex.test(email)) {
        return { error: 'Invalid email format.' };
    }

    if (!textRegex.test(company)) {
        return { error: 'Invalid company name format. Special characters are limited.' };
    }

    if (!textRegex.test(position)) {
        return { error: 'Invalid position format. Special characters are limited.' };
    }

    // Check if phone is just "+62" or too short
    const cleanPhone = phone.replace(/\D/g, ''); // remove non-digits
    if (cleanPhone.length < 10) {
        return { error: 'Phone number is too short. Please enter a valid mobile number.' };
    }

    if (phone && !phoneRegex.test(phone)) {
        return { error: 'Invalid phone format. Only numbers and standard phone symbols are allowed.' };
    }

    const { error } = await supabase
        .from('registrations')
        .insert({ name, email, phone, company, position })

    if (error) {
        console.error('Registration error:', error)
        return { error: 'Failed to register. You might be already registered.' }
    }

    revalidatePath('/registrants')
    return { success: true }
}
