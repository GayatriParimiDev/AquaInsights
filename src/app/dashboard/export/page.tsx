import { redirect } from 'next/navigation';

// This route has no dedicated UI — redirect to the main dashboard.
export default function ExportPage() {
  redirect('/dashboard');
}