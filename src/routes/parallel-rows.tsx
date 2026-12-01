import { createFileRoute, Link } from '@tanstack/react-router';
import articleCss from '~/styles/modulo-101.css?url';
import { seo } from '~/utils/seo';

const title = 'Arithmetic progressions in the union of two parallel rows';
const description =
	'An exact formula for the longest arithmetic progression that fits in the union of two rows with the same step. A research note by Igor Silva.';
const url = 'https://igorsilva.pro/parallel-rows';
const assets = '/papers/parallel-rows';
const archive =
	'https://github.com/igor9silva/open-math-agents/tree/8ce5a74516039360c23ddc79a9f70cdef53d4609/research/erdos142/parallel-rows';
const imageDescription =
	'Two rows of marks starting five apart give longest runs of four, six and eight terms as each row grows.';

export const Route = createFileRoute('/parallel-rows')({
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
	component: ParallelRows,
});

function ParallelRows() {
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
							<h1>The longest progression in two parallel rows</h1>
							<p className="mod101-intro">
								Mark every second integer starting at zero. Start another row five
								positions later, also marking every second integer. With five marks
								in each row, six consecutive integers appear in their union.
							</p>
							<p className="mod101-answer">
								<strong>The longest run has an exact formula.</strong> It depends
								on both row lengths and on the gap between their starts, measured
								in units of the common step.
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
							<img src={assets + '/rows.png'} width={960} height={440} alt={imageDescription} />
							<figcaption>
								The colors show which row contributed each mark. The bracket picks
								out a longest progression. Adding one mark to each row extends the
								bracket by two positions in these examples.
							</figcaption>
						</figure>
					</div>
					<div className="mod101-notes">
						<section>
							<h2>Why four and five agree</h2>
							<p>
								Take two rows of three terms and ask when they force a four-term
								progression. Then take two rows of four terms and ask when they force
								five. Exactly the same six starting gaps work in both cases. This
								pairing continues at lengths six and seven, eight and nine, and every
								later even length and its successor.
							</p>
						</section>
						<section>
							<h2>What was checked</h2>
							<p>
								The Lean kernel verified the criterion for every pair of row lengths,
								positive step and positive starting gap. A separate program searched
								217,668 finite examples. The paper also gives a counting formula and a
								proof of its least period.{' '}
								<a href={archive}>Proofs and reproduction instructions</a>
							</p>
							<p>
								The four-term case grew from work by RGerhardt-Pressmind and
								rgoldman73-dev on the Left to Solve project.{' '}
								<a href="https://github.com/lefttosolve2/open-math-agents/pull/100387">
									Original reduction
								</a>{' '}
								· <Link to="/displacement-covers">The displacement paper</Link>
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
