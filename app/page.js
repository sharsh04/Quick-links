import { redirect } from 'next/navigation';

// This is the root page handler for the path '/'
export default function Home() {
  // Immediately redirect the user to the main shortener form
  return redirect('/shorten');
}