import { createFileRoute, Link } from '@tanstack/react-router';
import { Button } from '~/components/ui/button';

export const Route = createFileRoute('/')({
	component: RouteComponent,
});

function RouteComponent() {
	return (
		<div className="flex flex-col items-center justify-center min-h-screen bg-background gap-4">
			<div className="text-4xl font-bold">isPro</div>
			<Link to="/modulo-101">Four-term progressions modulo 101</Link>
			<Link to="/parallel-triples-101">Nine parallel triples on the 101-cycle</Link>
			<Link to="/displacement-covers">Covering every displacement by parallel triples</Link>
			<Link to="/parallel-rows">The longest progression in two parallel rows</Link>
			<Link to="/mixed-van-der-waerden">How far can nine colors go?</Link>
			<Button variant="link" asChild>
				<a href="mailto:support@igorsilva.pro">Get Support</a>
			</Button>
		</div>
	);
}
