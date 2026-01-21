import { AppHero } from '@/components/app-hero'

const links: { label: string; href: string }[] = [
  { label: 'Solana Docs', href: 'https://docs.solana.com/' },
  { label: 'Solana Faucet', href: 'https://faucet.solana.com/' },
  { label: 'Solana Cookbook', href: 'https://solana.com/developers/cookbook/' },
  { label: 'Solana Stack Overflow', href: 'https://solana.stackexchange.com/' },
  { label: 'Solana Developers GitHub', href: 'https://github.com/solana-developers/' },
]

export function DashboardFeature() {
  return (
    <div>
      <AppHero title="gm" subtitle="Say hi to your new Solana app." />
      <div className="max-w-xl mx-auto py-6 sm:px-6 lg:px-8 text-center">
        <div className="space-y-2">
          <p>Here are some helpful links to get you started.</p>
          {links.map((link, index) => (
            <div key={index}>
              <a
                href={link.href}
                className="hover:text-gray-500 dark:hover:text-gray-300"
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label}
              </a>
            </div>
          ))}
        </div>
        
        <div className="mt-8 p-6 bg-gray-100 dark:bg-gray-800 rounded-lg">
          <h3 className="text-lg font-semibold mb-4">Program Instructions</h3>
          <div className="text-left space-y-2 text-sm">
            <p><strong>Create Todo:</strong> Creates a new todo account with a specified title.</p>
            <p><strong>Update Todo:</strong> Updates the title and completion status of an existing todo.</p>
            <p><strong>Delete Todo:</strong> Removes a todo account and returns its rent to the owner.</p>
            <p><strong>Toggle Complete:</strong> Marks a todo as complete or incomplete.</p>
            <p><strong>Get Todo:</strong> Retrieves the data of a specific todo account.</p>
            <p><strong>List Todos:</strong> Lists all todos owned by the current wallet.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
