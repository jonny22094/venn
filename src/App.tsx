import { OnboardingForm } from '@/components/onboarding/OnboardingForm'

export const App = () => (
  <main className="flex min-h-screen flex-col items-center gap-16 bg-neutral-100 px-4 py-12">
    <p className="text-lg">Step 1 of 5</p>
    <section className="w-full max-w-xl rounded-2xl border border-neutral-200 bg-white p-8">
      <h1 className="mb-6 text-center text-3xl">Onboarding Form</h1>
      <OnboardingForm />
    </section>
  </main>
)
