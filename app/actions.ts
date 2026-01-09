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

    if (!name || !email) {
        return { error: 'Name and email are required' }
    }

    // Validate inputs
    const nameRegex = /^[a-zA-Z\s\-\']+$/;
    const phoneRegex = /^[0-9\+\-\(\)\s]*$/;

    if (!nameRegex.test(name)) {
        return { error: 'Invalid name format. Only letters, spaces, hyphens, and apostrophes are allowed.' };
    }

    if (phone && !phoneRegex.test(phone)) {
        return { error: 'Invalid phone format. Only numbers and standard phone symbols are allowed.' };
    }

    const { error } = await supabase
        .from('registrations')
        .insert({ name, email, phone })

    if (error) {
        console.error('Registration error:', error)
        return { error: 'Failed to register. You might be already registered.' }
    }

    revalidatePath('/registrants')
    return { success: true }
}
