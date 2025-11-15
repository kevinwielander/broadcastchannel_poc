import './App.css';
import { MyHeader } from './components/MyHeader';
import { MyFooter } from './components/MyFooter';
import { MySidePanel } from './components/MySidePanel';
import { MyContent } from './components/MyContent';
import type { CSSProperties } from 'react';

function App() {
	return (
		<div style={layoutStyles.container}>
			<main style={layoutStyles.main}>
				<div style={layoutStyles.header}>
					<MyHeader />
				</div>
				<div style={layoutStyles.content}>
					<MyContent />
				</div>
				<div style={layoutStyles.footer}>
					<MyFooter />
				</div>
			</main>
			<aside style={layoutStyles.side}>
				<MySidePanel />
			</aside>
		</div>
	);
}
const layoutStyles: {
	container: CSSProperties;
	side: CSSProperties;
	main: CSSProperties;
	header: CSSProperties;
	content: CSSProperties;
	footer: CSSProperties;
} = {
	container: {
		display: 'flex',
		height: '100vh',
		width: '100vw',
		border: '1px solid #ddd',
		backgroundColor: 'blue',
	},
	side: {
		width: '200px',
		flexShrink: 0,
		borderLeft: '1px solid #ddd',
		overflowY: 'auto',
	},
	main: {
		flex: 1,
		display: 'flex',
		flexDirection: 'column',
		overflowY: 'auto',
	},
	header: {
		flexShrink: 0,
		borderBottom: '1px solid #eee',
		padding: '1rem',
	},
	content: {
		flex: '1 1 auto',
		minHeight: 0,
		overflowY: 'auto',
	},
	footer: {
		flexShrink: 0,
		borderTop: '1px solid #eee',
		padding: '1rem',
	},
};

export default App;
