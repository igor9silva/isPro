import { createFileRoute, Link } from '@tanstack/react-router';
import articleCss from '~/styles/modulo-101.css?url';
import { seo } from '~/utils/seo';

const title = 'The largest sets avoiding four-term arithmetic progressions modulo 101';
const description =
	'On a circle of 101 positions, at most 31 can be marked without forming a four-term arithmetic progression. There are exactly 16 optimal patterns up to affine symmetry.';
const url = 'https://igorsilva.pro/modulo-101';
const assets = '/papers/modulo-101';
const archive =
	'https://github.com/igor9silva/open-math-agents/tree/524fdd4985a2a55780e5ed8056382166126d19b3/research/erdos142/cyclic101-final-certificates';

export const Route = createFileRoute('/modulo-101')({
	head: () => ({
		meta: [
			...seo({
				title,
				description,
				url,
				type: 'article',
				image: assets + '/social.png',
				keywords:
					'additive combinatorics, arithmetic progressions, finite cyclic groups, Lean',
			}),
			{ name: 'author', content: 'Igor Silva' },
			{ name: 'citation_title', content: title },
			{ name: 'citation_author', content: 'Igor Silva' },
			{ name: 'citation_publication_date', content: '2026/12/01' },
			{ name: 'citation_pdf_url', content: 'https://igorsilva.pro' + assets + '/paper.pdf' },
			{
				property: 'og:image:alt',
				content: 'The 101-position circle with 21 marks kept, nine removed and ten added.',
			},
			{
				name: 'twitter:image:alt',
				content: 'A circle of 101 positions, marked with the changes from 30 to 31.',
			},
		],
		links: [
			{ rel: 'canonical', href: url },
			{ rel: 'stylesheet', href: articleCss },
		],
	}),
	component: Modulo101,
});

function Modulo101() {
	return (
		<main className="mod101" lang="en">
			<div className="mod101-sheet">
				<nav aria-label="Home">
					<Link to="/">isPro</Link>
				</nav>
				<article>
					<div className="mod101-lead">
						<header>
							<p className="mod101-byline">
								Igor Silva <span aria-hidden="true">/</span>{' '}
								<time dateTime="2026-12-01">1 December 2026</time>
							</p>
							<h1>{title}</h1>
							<p className="mod101-intro">
								Imagine a clock with 101 positions. How many can you mark before
								four marks form a progression with the same step from one to the
								next, counting around the clock?
							</p>
							<p className="mod101-answer">
								The answer is <strong>31</strong>. There are exactly{' '}
								<strong>16</strong> optimal patterns up to affine symmetry.
							</p>
							<div className="mod101-actions">
								<a className="mod101-pdf" href={assets + '/paper.pdf'}>
									Read the paper <span>PDF · 6 pages</span>
								</a>
								<a href="https://hexagonmath.org/2612.00512v1">
									Read on Hexagon <span>hexagon:2612.00512v1</span>
								</a>
								<a href={assets + '/supplement.zip'} download>
									Download the supplement <span>(ZIP)</span>
								</a>
							</div>
						</header>
						<figure>
							<img
								src={assets + '/clock.png'}
								width="600"
								height="600"
								alt="The 101 positions around a circle, with 21 filled dots for marks kept, nine open circles for removals and ten diamonds for additions."
							/>
							<figcaption>
								<div className="mod101-key" aria-hidden="true">
									<span>
										<i className="mod101-kept" />
										21 kept
									</span>
									<span>
										<i className="mod101-removed" />9 removed
									</span>
									<span>
										<i className="mod101-added" />
										10 added
									</span>
								</div>
								The 30 marks recorded in July and their unique closest 31-mark
								pattern. Position zero is at the top. Numbers increase clockwise.
							</figcaption>
						</figure>
					</div>
					<div className="mod101-notes">
						<section>
							<h2>One more mark takes 19 changes</h2>
							<p>
								In July 2026, TheoremDB gave bounds of 30 and 67 and recorded a set
								of 30 marks. Among all the optimal sets, exactly one keeps 21 of
								those marks. Every other optimum keeps fewer. To reach the closest
								one, you have to erase nine and add ten.
							</p>
							<p>
								Here a symmetry multiplies each position by the same nonzero number
								and then shifts the clock, always wrapping modulo 101. Counting
								every labelling separately gives 161,600 optimal sets. I found no
								earlier exact value for 101 in the sources cited in the paper.
							</p>
							<a href="https://theoremdb.org/statements/P2622/">
								The July question and its 30 marks
							</a>
						</section>
						<section>
							<h2>How the result was checked</h2>
							<p>
								A C++ program generated certificates for the exhaustive search. A
								separately implemented C++ checker verified all 143,926 starting
								cases. Within the resulting catalogue, Lean checked the greatest
								overlaps and the uniqueness of the nearest patterns. Replaying the
								full search in Lean remains open.
							</p>
							<p>
								This computation grew out of the Left to Solve marathon. Erdős
								problem 142 asks how the maximum grows on integer intervals. The
								paper gives a construction on intervals from the 31 marks and leaves
								the asymptotic question open.
							</p>
							<div className="mod101-sources">
								<a href={archive}>Code and certificates</a>
								<a href="https://www.erdosproblems.com/142">Erdős problem 142</a>
							</div>
						</section>
					</div>
					<footer>
						OpenAI Codex helped develop the arguments, run the searches, write the Lean
						proofs and prepare the manuscript.
					</footer>
				</article>
			</div>
		</main>
	);
}
