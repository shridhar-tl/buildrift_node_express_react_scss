import { ConfirmPopoverManager, ContextMenuManager, SnackbarManager, TooltipManager } from 'fluxo-ui';

function App() {
    return (
        <>
            <main className="app-shell">
                <div>
                    <h1 className="app-title">Welcome to your app</h1>
                    <p className="app-tagline">This scaffold is ready — start implementing the project.</p>
                </div>
            </main>
            <SnackbarManager />
            <TooltipManager />
            <ContextMenuManager />
            <ConfirmPopoverManager />
        </>
    );
}

export default App;
