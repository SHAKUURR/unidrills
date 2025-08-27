import Link from "next/link";

export default function Home() {
	return (
		<main className="flex min-h-screen items-center justify-center bg-gray-50">
			<div className="text-center">
				<h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
					Your university... <br /> and more.
				</h1>

				<Link href="/review">
					<button className="px-6 py-3 rounded-2xl bg-brand text-white font-medium text-lg cursor-pointer">
						Give Review
					</button>
				</Link>
			</div>
		</main>
	);
}
