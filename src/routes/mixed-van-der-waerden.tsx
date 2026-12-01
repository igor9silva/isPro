import { createFileRoute, Link } from '@tanstack/react-router';
import articleCss from '~/styles/modulo-101.css?url';
import { seo } from '~/utils/seo';

const title = 'Mixed van der Waerden numbers at prime length with two extra colors';
const description =
	'A computer-assisted proof of a 2018 conjecture about colorings of integer intervals. A research paper by Igor Silva.';
const url = 'https://igorsilva.pro/mixed-van-der-waerden';
const assets = '/papers/mixed-van-der-waerden';
const archive =
	'https://github.com/igor9silva/open-math-agents/tree/1846854f53c082b1e7fa2ba6c62c43db3d611c0b/research/erdos142/mixed-van-der-waerden';
const imageDescription =
	'A coloring of 44 sites. The six multiples of seven, 43 and 44 each have their own color. The other 36 sites share one color.';

export const Route = createFileRoute('/mixed-van-der-waerden')({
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
		links: [{ rel: 'canonical', href: url }, { rel: 'stylesheet', href: articleCss }],
	}),
	component: MixedPrimeColorings,
});

function MixedPrimeColorings() {
	return (
		<main className="mod101" lang="en">
			<div className="mod101-sheet">
				<nav aria-label="Home"><Link to="/">isPro</Link></nav>
				<article>
					<div className="mod101-lead">
						<header>
							<p className="mod101-byline">Igor Silva · 1 December 2026</p>
							<h1>How far can nine colors go?</h1>
							<p className="mod101-intro">
								Color the integers starting at one. Use the first color as often as
								you like, and each of the other eight colors at most once. How far
								can you go before seven equally spaced sites share the first color?
							</p>
							<p className="mod101-answer">
								<strong>You can color 44 sites. At 45 a progression is forced.</strong>{' '}
								For every prime length p greater than three, with p + 2 colors
								available, the exact threshold is p(p − 1) + 3.
							</p>
							<div className="mod101-actions">
								<a className="mod101-pdf" href={assets + '/paper.pdf'}>Read the paper <span>PDF</span></a>
								<a href={assets + '/supplement.zip'} download>Download the supplement <span>(ZIP)</span></a>
							</div>
						</header>
						<figure>
							<img src={assets + '/holes.png'} width={984} height={248} alt={imageDescription} />
							<figcaption>
								At length 44, each orange site uses a different color. Every progression
								of seven sites meets at least one orange site.
							</figcaption>
						</figure>
					</div>
					<div className="mod101-notes">
						<section>
							<h2>The conjecture from 2018</h2>
							<p>
								Maran, Reddy, Sharma and Tripathi confined the threshold to three
								consecutive integers. They conjectured it was the smallest of the three.
								The proof arranges sites in rows of width p and uses the columns of the
								rare colors to rule out an avoiding coloring at that endpoint.{' '}
								<a href="https://doi.org/10.1216/RMJ-2018-48-3-885">Original paper</a>
							</p>
						</section>
						<section>
							<h2>What was checked</h2>
							<p>
								Lean verified the formula for every prime p greater than three and
								its interpretation for actual colorings. Two independent programs
								search the ten prime lengths from 5 through 37. The contributor
								555tery gave a separate argument for three of those primes.{' '}
								<a href={archive}>Proofs and reproduction instructions</a>{' '}
								· <a href="https://github.com/lefttosolve2/open-math-agents/pull/116939">Research discussion</a>
							</p>
						</section>
					</div>
					<footer>OpenAI Codex assisted with the arguments, searches, formal proofs and manuscript.</footer>
				</article>
			</div>
		</main>
	);
}
