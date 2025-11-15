import { useState } from 'react';
import { MySidePanelContent } from './MySidePanelContent';
import PopOutWrapper from './PopOutWrapper';

export function MySidePanel() {
	const [isPoppedOut, setIsPoppedOut] = useState(false);
	const [isExpanded, setIsExpanded] = useState(false);

	const handleClose = () => {
		setIsPoppedOut(false);
	};

	return (
		<>
			{!isPoppedOut && (
				<button onClick={() => setIsExpanded((e) => !e)}>
					{isExpanded ? 'Collapse' : 'Expand'}
				</button>
			)}
			<button onClick={() => setIsPoppedOut((p) => !p)}>
				{isPoppedOut ? 'Dock' : 'Pop Out'}
			</button>

			{!isPoppedOut && isExpanded && <MySidePanelContent />}

			{isPoppedOut && (
				<PopOutWrapper
					onClose={handleClose}
					url=""
					features="width=800,height=600,left=200,top=200"
				>
					<MySidePanelContent />
				</PopOutWrapper>
			)}
		</>
	);
}
