import { verifyWebhook } from '@clerk/nextjs/webhooks'
import { WebhookEvent } from '@clerk/nextjs/server'
import { Webhook } from 'svix'
import { headers } from 'next/headers'
import { NextRequest } from 'next/server'
import { createUser } from '@/lib/users'
import { User } from '@prisma/client'

export async function POST(req: NextRequest) {
  const WEBHOOK_SECRET = process.env.CLERK_WEBHOOK_SECRET

  if (!WEBHOOK_SECRET) {
    throw new Error(
      'Please add WEBHOOK_SECRET from Clerk Dashboard to .env or .env.local'
    )
  }

  // Get the headers
  const headerPayload = headers()
  const svix_id = (await headerPayload).get('svix-id')
  const svix_timestamp = (await headerPayload).get('svix-timestamp')
  const svix_signature = (await headerPayload).get('svix-signature')

  // If there are no headers, error out
  if (!svix_id || !svix_timestamp || !svix_signature) {
    return new Response('Error occured -- no svix headers', {
      status: 400,
    })
  }

  // Get the body
  const payload = await req.json()
  const body = JSON.stringify(payload)

  // Create a new Svix instance with your secret.
  const wh = new Webhook(WEBHOOK_SECRET)

  let evt: WebhookEvent

  // Verify the payload with the headers
  try {
    // const evt = await verifyWebhook(req)

    evt = wh.verify(body, {
      'svix-id': svix_id,
      'svix-timestamp': svix_timestamp,
      'svix-signature': svix_signature,
    }) as WebhookEvent

    // Do something with payload
    // For this guide, log payload to console
    // const { id } = evt.data
    // const eventType = evt.type
    // console.log(`Received webhook with ID ${id} and event type of ${eventType}`)
    // console.log('Webhook payload:', evt.data)

    // return new Response('Webhook received', { status: 200 })
  } catch (err) {
    console.error('Error verifying webhook:', err)
    return new Response('Error verifying webhook', { status: 400 })
  }

  const eventType = evt.type

  if (eventType === 'user.created') {
    const { id, email_addresses, image_url, first_name, last_name, username } =
      evt.data

    if (!id || !email_addresses) {
      return new Response('Missing required fields', { status: 400 })
    }

    const user = {
      clerkUserId: id,
      email: email_addresses[0].email_address,
      ...(first_name ? { firstName: first_name } : {}),
      ...(last_name ? { lastName: last_name } : {}),
      ...(image_url ? { imageUrl: first_name } : {}),
    }

    await createUser(user as User)

    return new Response('User created', { status: 200 })
  }

  // if (eventType === 'user.updated') {
  //   const { id, email_addresses, image_url, first_name, last_name, username } =
  //     evt.data

  //   const user = {
  //     clerkId: id,
  //     email: email_addresses[0].email_address,
  //     username: username!,
  //     firstName: first_name,
  //     lastName: last_name,
  //     photo: image_url,
  //   }

  //   const updatedUser = await update
}
