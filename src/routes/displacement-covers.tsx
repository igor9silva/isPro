import { createFileRoute, Link } from '@tanstack/react-router';
import articleCss from '~/styles/modulo-101.css?url';
import { seo } from '~/utils/seo';

const title = 'Covering every displacement by parallel triples';
const description =
	'How a single set of integers can realize every separation between pairs of triples while avoiding every four-term progression. A research note by Igor Silva.';
const url = 'https://igorsilva.pro/displacement-covers';
const assets = '/papers/displacement-covers';
const archive =
	'https://github.com/igor9silva/open-math-agents/tree/2f96142e8f9772be6a85b6dbb9e6ebb01e8ce5c1/research/erdos142/displacement-covers';
const imageDescription = 'Four pairs of triples marked on the same set of twenty integers.';

export const Route = createFileRoute('/displacement-covers')({
	head: () => ({
		meta: [
			...seo({ title, description, url, type: 'article', image: assets + '/social.png' }),
			{ name: 'citation_title', content: title },
			{ name: 'citation_author', content: 'Igor Silva' },
			{ name: 'citation_publication_date', content: '2026/12/01' },
			{ name: 'citation_pdf_url', content: 'https://igorsilva.pro' + assets + '/paper.pdf' },
			{ property: 'og:image:alt', content: imageDescription },
			{ name: 'twitter:image:alt', content: imageDescription },
		],
		links: [
			{ rel: 'canonical', href: url },
			{ rel: 'stylesheet', href: articleCss },
		],
	}),
	component: DisplacementCovers,
});

function DisplacementCovers() {
	return (
		<main className="mod101" lang="en">
			<div className="mod101-sheet">
				<nav aria-label="Home">
					<Link to="/">isPro</Link>
				</nav>
				<article>
					<div className="mod101-lead">
						<header>
							<p className="mod101-byline">Igor Silva · 1 December 2026</p>
							<h1>Covering every displacement by parallel triples</h1>
							<p className="mod101-intro">
								Mark some integers without ever marking four equally spaced numbers.
								Can two three-term progressions start any distance you ask for,
								using only small steps?
							</p>
							<p className="mod101-answer">
								<strong>Steps 1, 3 and 4 suffice.</strong> Pick a maximum distance
								Q. One set realizes every distance up to Q, with a number of marks
								growing only as the square root of Q. That order is optimal.
							</p>
							<div className="mod101-actions">
								<a className="mod101-pdf" href={assets + '/paper.pdf'}>
									Read the paper <span>PDF</span>
								</a>
								<a href={assets + '/supplement.zip'} download>
									Download the supplement <span>(ZIP)</span>
								</a>
							</div>
						</header>
						<figure>
							<img
								src={assets + '/witness.png'}
								width={1056}
								height={346}
								alt="The top and bottom lines mark two triples in each of four rows. Their starting points are respectively 1, 2, 3 and 4 apart."
							/>
							<figcaption>
								Each row shows the same 20 marks from 0 to 42. The highlighted
								triples have the same step within a row. Lean verifies that these
								first four distances require a span of at least 42.
							</figcaption>
						</figure>
					</div>
					<div className="mod101-notes">
						<section>
							<h2>Which steps work?</h2>
							<p>
								To realize a gap of 3, at least one triple step must be as large as
								4. With steps capped at 4, gaps of 2, 3 and 6 force steps 3, 4 and 1
								respectively. If the cap rises to 5, just two steps suffice for all
								gaps, 1 and 5.
							</p>
							<p>
								For any allowed steps, two or three suffice whenever the whole
								list works. If no pair works, the list contains a scaled copy of
								one of five triples. Of the 16,777,215 nonempty choices of steps
								from 1 through 24, exactly 168 fail. The construction uses
								cyclic difference sets introduced by James Singer in 1938.{' '}
								<a href="https://arxiv.org/html/1702.02631v6#S3">
									Singer’s theorem
								</a>
							</p>
						</section>
						<section>
							<h2>What was checked</h2>
							<p>
								Lean verifies the construction for every finite choice of positive
								steps, the five triples and the formula counting the choices that
								fail. The proofs include Singer’s classical theorem, the optimal
								square-root growth and the sharp span of 42 for the example above.{' '}
								<a href={archive}>Proofs and reproduction instructions</a>
							</p>
							<p>
								RGerhardt-Pressmind identified six obstructions to a pair of triples
								in the Left to Solve marathon. This article asks when all permitted
								distances can coexist.{' '}
								<a href="https://github.com/lefttosolve2/open-math-agents/pull/100387">
									Original reduction
								</a>{' '}
								· <Link to="/parallel-triples-101">The companion paper</Link>
							</p>
						</section>
					</div>
					<footer>
						OpenAI Codex helped develop the arguments, formalize the proofs and prepare
						the manuscript.
					</footer>
				</article>
			</div>
		</main>
	);
}
