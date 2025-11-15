import React, { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

interface PopOutWrapperProps {
	children?: ReactNode;
	url?: string;
	name?: string;
	features?: string;
	onOpen?: (win: Window) => void;
	onClose?: () => void;
	render?: (win: Window) => ReactNode;
}

const PopOutWrapper: React.FC<PopOutWrapperProps> = ({
	children,
	url = '',
	name = '',
	features = 'width=600,height=400,left=200,top=200',
	onOpen,
	onClose,
	render,
}) => {
	const [popupWin, setPopupWin] = useState<{
		win: Window;
		container: HTMLElement;
	} | null>(null);

	const hasOpenedRef = useRef(false);

	useEffect(() => {
		// Prevent double execution in Strict Mode
		if (hasOpenedRef.current) return;
		hasOpenedRef.current = true;

		let win: Window | null = null;
		let interval: number | null = null;

		console.log('Opening popup window with url:', url);

		const timeoutId = setTimeout(() => {
			win = window.open(url, name, features);
			if (!win) return;

			const container = win.document.createElement('div');
			win.document.body.appendChild(container);

			Array.from(document.styleSheets).forEach((styleSheet) => {
				try {
					if (styleSheet.href) {
						const link = win!.document.createElement('link');
						link.rel = 'stylesheet';
						link.href = styleSheet.href;
						win!.document.head.appendChild(link);
					} else if (styleSheet.cssRules) {
						const style = win!.document.createElement('style');
						Array.from(styleSheet.cssRules).forEach((rule) => {
							style.appendChild(
								win!.document.createTextNode(rule.cssText)
							);
						});
						win!.document.head.appendChild(style);
					}
				} catch (e) {
					console.warn('Could not copy stylesheet', e);
				}
			});

			setPopupWin({ win, container });
			onOpen?.(win);

			const handleBeforeUnload = () => {
				onClose?.();
			};
			win.addEventListener('beforeunload', handleBeforeUnload);

			interval = window.setInterval(() => {
				if (win!.closed) {
					window.clearInterval(interval!);
					onClose?.();
					setPopupWin(null);
				}
			}, 500);
		}, 0);

		return () => {
			hasOpenedRef.current = false;
			clearTimeout(timeoutId);
			if (interval) {
				window.clearInterval(interval);
			}
			if (win && !win.closed) {
				win.close();
			}
		};
	}, [url, name, features, onOpen, onClose]);

	if (!popupWin) return null;

	const content = render ? render(popupWin.win) : children;
	return createPortal(content, popupWin.container);
};

export default PopOutWrapper;
