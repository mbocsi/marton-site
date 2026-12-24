import { Card, CardContent, CardHeader } from "./components/ui/card";

function ExtLink({ href, children }: { href: string; children: string }) {
	return (
		<a
			href={href}
			className="hover:opacity-80 transition text-primary"
			target="_blank"
			rel="noopener noreferrer"
		>
			{children}
		</a>
	);
}

export function About() {
	return (
		<div className="">
			<title>Marton Bocsi - About</title>
			<section className="space-y-4">
				<Card>
					<CardHeader>
						<h2 className="text-2xl font-bold tracking-tight">
							About Me
						</h2>
					</CardHeader>
					<CardContent className="space-y-4">
						<p className="text-base leading-relaxed text-muted-foreground">
							Hi! I'm Marton, a software engineer at AWS, where I
							work on{" "}
							<ExtLink href="https://partyrock.aws/explore-ai">
								PartyRock
							</ExtLink>
							. I graduated from the{" "}
							<ExtLink href="https://www.wisc.edu/">
								University of Wisconsin-Madison
							</ExtLink>{" "}
							with degrees in Computer Engineering and Computer
							Science, along with a certificate in Physics.
						</p>
						<p className="text-base leading-relaxed text-muted-foreground">
							Most of what I build is for the web, from the
							interface down to the APIs and data behind it.
							These days that often means products built around
							LLMs, plus the infrastructure that keeps them
							running: AWS CDK, deployment pipelines and
							monitoring. I like owning a feature end to end and
							keeping it simple enough that it stays easy to
							change.
						</p>
						<p className="text-base leading-relaxed text-muted-foreground">
							My main tools are{" "}
							<ExtLink href="https://www.typescriptlang.org/">
								TypeScript
							</ExtLink>{" "}
							and <ExtLink href="https://react.dev/">React</ExtLink>
							, with <ExtLink href="https://go.dev/">Go</ExtLink>{" "}
							and{" "}
							<ExtLink href="https://www.python.org/">
								Python
							</ExtLink>{" "}
							when the job calls for them. I've shipped on{" "}
							<ExtLink href="https://aws.amazon.com/cdk/">
								AWS CDK
							</ExtLink>
							,{" "}
							<ExtLink href="https://workers.cloudflare.com/">
								Cloudflare Workers
							</ExtLink>{" "}
							and{" "}
							<ExtLink href="https://www.docker.com/">
								Docker
							</ExtLink>
							.
						</p>
						<p className="text-base leading-relaxed text-muted-foreground">
							I also have a soft spot for hardware. I've
							contributed to student CubeSat missions and built
							IoT tools for sensor data, and I still enjoy getting
							hardware and software to cooperate.
						</p>
						<p className="text-base leading-relaxed text-muted-foreground">
							When I'm not coding, you'll probably find me deep in
							a side project (usually involving too many wires),
							geeking out over Formula 1 strategy, or curating my
							ever-evolving K-pop playlist. I also love to travel:
							Check out my{" "}
							<ExtLink href="https://www.instagram.com/martonbocsi/">
								Instagram
							</ExtLink>{" "}
							profile for photos from my travels.
						</p>
						<p className="text-base leading-relaxed text-muted-foreground">
							- Marton
						</p>
					</CardContent>
				</Card>
			</section>
		</div>
	);
}
