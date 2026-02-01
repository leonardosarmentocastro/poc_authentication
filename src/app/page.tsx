"use client";

import { Button, Container, Title, Text, Stack, Paper } from "@mantine/core";

export default function Home() {
  return (
    <Container size="sm" py="xl">
      <Stack gap="xl" align="center">
        <Title order={1}>Authentication POC</Title>
        <Text c="dimmed" ta="center">
          Next.js app with TypeScript, Tailwind CSS, TanStack Query/Form, and
          Mantine
        </Text>

        <Paper shadow="md" p="xl" radius="md" withBorder className="w-full">
          <Stack gap="md">
            <Title order={3}>Getting Started</Title>
            <Text size="sm" c="dimmed">
              This project is set up with:
            </Text>
            <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
              <li>Next.js 16 with App Router</li>
              <li>TypeScript for type safety</li>
              <li>Tailwind CSS for utility styling</li>
              <li>Mantine for UI components</li>
              <li>TanStack Query for data fetching</li>
              <li>TanStack Form for form management</li>
            </ul>
            <Button variant="filled" mt="md">
              Get Started
            </Button>
          </Stack>
        </Paper>
      </Stack>
    </Container>
  );
}
