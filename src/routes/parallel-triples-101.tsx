import { createFileRoute, Link } from '@tanstack/react-router';
import articleCss from '~/styles/modulo-101.css?url';
import { seo } from '~/utils/seo';

const title = 'Parallel triples in four-term-progression-free sets modulo 101';
const description =
	'Nine triples of one step fit on the 101-cycle. They force a unique 27-point pattern up to translation and reflection. A research note by Igor Silva.';
const url = 'https://igorsilva.pro/parallel-triples-101';
const assets = '/papers/parallel-triples-101';
const archive =
	'https://github.com/igor9silva/open-math-agents/tree/bc6186f766201c87712f3ee80e39f2f8c47839f8/research/erdos142/parallel-triples-101';

export const Route = createFileRoute('/parallel-triples-101')({
	head: () => ({
		meta: [
			...seo({ title, description, url, type: 'article', image: assets + '/social.png' }),
			{ name: 'citation_title', content: title },
			{ name: 'citation_author', content: 'Igor Silva' },
			{ name: 'citation_publication_date', content: '2026/12/01' },
			{ name: 'citation_pdf_url', content: 'https://igorsilva.pro' + assets + '/paper.pdf' },
			{
				property: 'og:image:alt',
				content: 'Nine blocks of three marks on a 101-position clock.',
			},
			{
				name: 'twitter:image:alt',
				content: 'Nine equally oriented triples on the 101-cycle.',
			},
		],
		links: [
			{ rel: 'canonical', href: url },
			{ rel: 'stylesheet', href: articleCss },
		],
	}),
	component: ParallelTriples,
});

function ParallelTriples() {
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
							<h1>Nine parallel triples on the 101-cycle</h1>
							<p className="mod101-intro">
								Mark a clock with 101 positions. Count every triple of marks reached
								by taking the same step twice. How many triples can share that step
								if four evenly spaced marks are forbidden at every step?
							</p>
							<p className="mod101-answer">
								<strong>Nine.</strong> Those triples use exactly{' '}
								<strong>27 marks</strong>. Add a mark anywhere else and four marks
								form a progression.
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
								src={assets + '/cycle.png'}
								width="734"
								height="734"
								alt="A 101-position clock with triples beginning at 0, 5, 10, 20, 39, 44, 53, 63 and 68."
							/>
							<figcaption>
								Each rust-colored mark begins a block of three. At step one, every
								nine-triple clock is a rotation or reflection of this pattern.
							</figcaption>
						</figure>
					</div>
					<div className="mod101-notes">
						<section>
							<h2>More marks can mean fewer triples</h2>
							<p>
								With 27 marks, the maximum is nine triples of a prescribed step.
								With 28 or 29 marks, it falls to eight. With 30 or 31, it falls to
								seven. Examples attain every one of these bounds.
							</p>
							<p>
								The earlier paper determines how many marks the clock can hold in
								total. <Link to="/modulo-101">The 31-mark maximum</Link>
							</p>
						</section>
						<section>
							<h2>On a straight line</h2>
							<p>
								An interval needs at least <strong>46 positions</strong> to hold
								eight parallel triples without a four-term progression. The step at
								that minimum is 17. Nine triples need <strong>55 positions</strong>{' '}
								and a step of 21. At either minimum, the pattern is unique up to
								reflection once the interval is fixed.
							</p>
							<p>
								There is also a result for every interval length. Let U count the
								most triples of consecutive marks a free set can contain. Then the
								largest number of marks in any free set lies between 3U and 5U + 2.
								Keep the marks in one residue class modulo five and each can grow
								into a block of three. The paper proves why that construction works.
							</p>
						</section>
						<section>
							<h2>Checking the result</h2>
							<p>
								Lean checks the maximum for every size through 31 and every fixed
								step. Nine triples force the 27-mark clock shown above. Eight triples
								allow at most 29 marks, and seven can coexist with 31. The proof
								also classifies the shortest integer examples. Two independent
								searches count every eight-triple configuration.{' '}
								<a href={archive}>Research archive</a>
							</p>
							<p>
								RGerhardt-Pressmind identified six ways two triples can force four
								evenly spaced marks. This paper proves those six exhaust the
								positive integer possibilities.{' '}
								<a href="https://github.com/lefttosolve2/open-math-agents/pull/100387">
									Original contribution
								</a>
							</p>
						</section>
					</div>
					<footer>
						OpenAI Codex helped develop the arguments, implement and check the searches,
						formalize lemmas and write the manuscript.
					</footer>
				</article>
			</div>
		</main>
	);
}
