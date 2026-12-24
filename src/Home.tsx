import { Link } from "react-router";
import { Card, CardContent, CardHeader } from "./components/ui/card";
import { Button } from "./components/ui/button";

function App() {
	return (
		<div className="space-y-8">
			<header className="flex space-x-4 items-center">
				<img
					src="/IMG_1104.png"
					alt="Marton Bocsi"
					className="w-20 border"
				/>
				<div>
					<h1 className="text-4xl font-bold tracking-tight">
						Marton Bocsi
					</h1>
					<p className="text-lg text-accent-foreground">
						Software Engineer · Web and AI products
					</p>
				</div>
			</header>
			<Card>
				<CardHeader className="text-xl font-semibold">
					Hey, I'm Marton!
				</CardHeader>
				<CardContent className="text-base leading-relaxed space-y-3">
					<p>
						I'm a software engineer at AWS, working on{" "}
						<a
							href="https://partyrock.aws/explore-ai"
							className="text-primary underline underline-offset-4 hover:opacity-80 transition"
							target="_blank"
							rel="noopener noreferrer"
						>
							PartyRock
						</a>
						, which offers free, hands-on AI education for students
						13 and up. I mostly build for the web, and that often
						reaches into LLM features, infrastructure with AWS CDK,
						pipelines and monitoring.
					</p>
					<p>
						Feel free to contact me about anything at{" "}
						<a
							href="mailto:mvbocsi@gmail.com"
							className="text-primary underline underline-offset-4 hover:opacity-80 transition"
						>
							mvbocsi@gmail.com
						</a>
						!
					</p>
				</CardContent>
			</Card>
			<section className="space-y-3">
				<p>
					At PartyRock I've worked on the classroom modules from the
					start, from research and testing with students to
					delivering the Amazon Future Engineer modules.
				</p>
				<p>
					On the side, I built{" "}
					<a
						href="https://genimix.dev"
						className="underline underline-offset-4 hover:opacity-80 transition text-primary"
						target="_blank"
						rel="noopener noreferrer"
					>
						Genimix
					</a>
					, an AI image generation platform for developers that
					bundles model APIs and image storage on Cloudflare Workers
					and R2.
				</p>
			</section>
			<div className="flex flex-wrap gap-4 pt-2">
				<Button asChild variant="outline">
					<Link to="/projects">Explore Projects</Link>
				</Button>
				<Button asChild variant="outline">
					<Link to="/resume">View Resume</Link>
				</Button>
				<Button asChild variant="outline">
					<Link
						to="https://github.com/mbocsi"
						target="_blank"
						rel="noopener noreferrer"
					>
						GitHub
					</Link>
				</Button>
			</div>
		</div>
	);
}

export default App;
