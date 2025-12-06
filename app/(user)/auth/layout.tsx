
export default function LogInLayout({
                                        children,
                                    }: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <main>
            auth-layout
            {children}
        </main>
    );
}
