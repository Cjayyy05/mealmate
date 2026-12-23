# Mealmate

A mobile app for planning meals with people nearby: find a restaurant on the map, create a meal plan, invite others and chat as a group.

Built with React Native and Expo by a team of two as our Diploma in Information Technology final project (January to March 2025).

![Mealmate demo: finding a restaurant, creating a meal plan, chatting and inviting another user](docs/demo.gif)

[Watch the full-quality video](docs/demo.mp4)

## Features

- **Accounts and profiles:** sign up, log in, and edit your profile and photo
- **Restaurant map:** search nearby restaurants and see photos, opening hours, reviews and distance
- **Meal plans:** create a plan at a restaurant, or browse and join other people's plans
- **Invites and notifications:** invite another user from the map, and accept or reject invites
- **Group chat:** real-time messages and photo sharing for each meal plan

## Tech stack

| Area | Tools |
|---|---|
| App | React Native, Expo, Expo Router |
| Backend | Supabase (authentication, database, real-time updates, file storage) |
| Maps | Google Maps, Places, Geocoding and Distance Matrix APIs |

## Who built what

- **Teoh Chung Jay:** login and sign-up, user profiles and photo upload, the first version of real-time chat, opening a user's info from their map marker, and the first version of notifications
- **Jarett:** the map and restaurant search, creating and joining meal plans, sending invites, photo sharing in chat, and later work on chat and notifications

## Running it locally

The original backend isn't included, so you need your own Supabase project and Google Maps API key.

1. Install the packages: `npm install`
2. Copy `.env.example` to `.env` and fill in your values.
3. In Supabase, create the tables the app uses (`users`, `userLocation`, `meal_plans`, `meal_plan_users`, `invitations`, `notifications`, `chats`, `group_members`, `messages`) and a storage bucket called `uploads`. Turn on Row Level Security for every table.
4. Start the app: `npx expo start`

Values starting with `EXPO_PUBLIC_` are built into the app, so restrict your Google key to your app and to the APIs it uses.

## Known limitations

- This was a student project and is no longer hosted or maintained.
- Opening the map shares your location with every logged-in user. A real release would need an in-app choice to share it or not.
