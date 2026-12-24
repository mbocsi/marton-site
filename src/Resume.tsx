export function Resume() {
	return (
		<div className="space-y-4">
			<title>Marton Bocsi - Resume</title>
			<h1 className="text-3xl font-bold tracking-tight">Resume</h1>
			<p className="text-base leading-relaxed text-muted-foreground">
				You can find my experience on{" "}
				<a
					href="https://www.linkedin.com/in/marton-bocsi/"
					className="text-primary underline underline-offset-4 hover:opacity-80 transition"
					target="_blank"
					rel="noopener noreferrer"
				>
					LinkedIn
				</a>
				, and I'm happy to send my resume if you{" "}
				<a
					href="mailto:mvbocsi@gmail.com"
					className="text-primary underline underline-offset-4 hover:opacity-80 transition"
				>
					email me
				</a>
				.
			</p>
		</div>
	);
}
