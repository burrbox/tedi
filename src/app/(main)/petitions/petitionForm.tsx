"use client";

import Loading from "@/components/loading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { savePetitionSignature } from "@/lib/serverActions";
import { useState, type FormEvent } from "react";

export default function PetitionForm({ name, city }: { name: string; city: string }) {
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [done, setDone] = useState(false);
	const [error, setError] = useState("");
	const headingId = `${name}-form-title`;
	const eligibilityId = `${name}-eligibility`;

	const submitForm = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (isSubmitting) return;

		const formData = new FormData(event.currentTarget);
		setIsSubmitting(true);
		setError("");
		try {
			const result = await savePetitionSignature(name, formData);
			if (result.error) {
				setError(result.error);
			} else {
				setDone(true);
			}
		} catch {
			setError("We couldn’t save your signature. Please try again.");
		} finally {
			setIsSubmitting(false);
		}
	};

	if (done) {
		return (
			<p
				role="status"
				className="rounded-xl bg-white p-6 text-center font-medium text-green-700 shadow-sm dark:bg-stone-800 dark:text-green-400"
			>
				Thank you for signing the {city} petition!
			</p>
		);
	}

	return (
		<form
			aria-labelledby={headingId}
			aria-describedby={eligibilityId}
			className="space-y-5 rounded-xl bg-white p-5 shadow-sm sm:p-6 dark:bg-stone-800"
			onSubmit={submitForm}
		>
			<h3 id={headingId} className="text-xl font-semibold text-stone-900 dark:text-stone-100">
				Sign the {city} petition
			</h3>
			<p
				id={eligibilityId}
				className="rounded-md border border-blue-200 bg-blue-50 p-3 text-sm text-blue-950 dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-100"
			>
				<strong>{city} residents only.</strong> Please sign only if you live in {city}, Texas. We collect your address
				to confirm residency.
			</p>
			<fieldset
				disabled={isSubmitting}
				className="grid min-w-0 gap-4 sm:grid-cols-2 [&_input]:border-stone-500 [&_textarea]:border-stone-500"
			>
				<label className="space-y-1 text-sm font-medium">
					<span>First name *</span>
					<Input name="firstName" autoComplete="given-name" maxLength={100} required />
				</label>
				<label className="space-y-1 text-sm font-medium">
					<span>Last name *</span>
					<Input name="lastName" autoComplete="family-name" maxLength={100} required />
				</label>
				<label className="space-y-1 text-sm font-medium sm:col-span-2">
					<span>Email *</span>
					<Input name="email" type="email" autoComplete="email" maxLength={254} required />
				</label>
				<label className="space-y-1 text-sm font-medium sm:col-span-2">
					<span>Residential address *</span>
					<Input name="address" placeholder="Street address, unit, city, and state" maxLength={300} required />
				</label>
				<label className="space-y-1 text-sm font-medium">
					<span>ZIP code *</span>
					<Input name="zipCode" autoComplete="postal-code" inputMode="numeric" maxLength={10} required />
				</label>
				<label className="space-y-1 text-sm font-medium sm:col-span-2">
					<span>Message (optional)</span>
					<Textarea name="message" maxLength={2000} rows={3} />
				</label>
			</fieldset>
			{error && (
				<p role="alert" className="text-sm text-red-700 dark:text-red-300">
					{error}
				</p>
			)}
			<Button
				type="submit"
				disabled={isSubmitting}
				className="w-full bg-blue-700 text-white hover:bg-blue-800 dark:bg-blue-700 dark:text-white dark:hover:bg-blue-600"
			>
				{isSubmitting && <Loading className="mr-2" />}
				{isSubmitting ? "Submitting…" : "Sign petition"}
			</Button>
		</form>
	);
}
