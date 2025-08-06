
import { Suspense } from "react";

export default function DevSettings() {
  return (
    <Suspense fallback="Loading">
      <div className="max-w-6xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">🔧 Developer Settings</h1>

      {/* API Keys */}
      <section className="bg-white p-6 rounded-lg shadow mb-8">
        <h2 className="text-xl font-semibold mb-4">API Keys</h2>
        <div className="mb-4">
          <label className="block text-sm font-medium">Public Key</label>
          <div className="flex items-center justify-between bg-gray-100 p-3 rounded-md mt-1">
            <span className="text-sm text-gray-700">pk_test_abc123xyz</span>
            <button className="text-blue-500 text-sm hover:underline">
              Copy
            </button>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium">Secret Key</label>
          <div className="flex items-center justify-between bg-gray-100 p-3 rounded-md mt-1">
            <span className="text-sm text-gray-400">•••••••••••••••••••••</span>
            <div className="flex gap-4">
              <button className="text-blue-500 text-sm hover:underline">
                Reveal
              </button>
              <button className="text-blue-500 text-sm hover:underline">
                Copy
              </button>
            </div>
          </div>
        </div>
        <button className="mt-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 text-sm">
          Regenerate Key
        </button>
      </section>

      {/* Environment Mode */}
      <section className="bg-white p-6 rounded-lg shadow mb-8">
        <h2 className="text-xl font-semibold mb-4">Environment Mode</h2>
        <div className="flex items-center gap-6">
          <label className="inline-flex items-center">
            <input
              type="radio"
              name="env"
              defaultChecked
              className="form-radio text-blue-600"
            />
            <span className="ml-2 text-sm">Development</span>
          </label>
          <label className="inline-flex items-center">
            <input
              type="radio"
              name="env"
              className="form-radio text-blue-600"
            />
            <span className="ml-2 text-sm">Production</span>
          </label>
        </div>
        <p className="text-sm text-gray-500 mt-2">
          Use Development mode to test APIs safely.
        </p>
      </section>

      {/* Sandbox Features */}
      <section className="bg-white p-6 rounded-lg shadow mb-8">
        <h2 className="text-xl font-semibold mb-4">Sandbox Features</h2>
        <table className="w-full text-sm table-auto border border-gray-200">
          <thead>
            <tr className="bg-gray-50 text-left">
              <th className="p-3 border-b">Feature</th>
              <th className="p-3 border-b">Enabled</th>
              <th className="p-3 border-b">Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-3 border-b">Test Payments</td>
              <td className="p-3 border-b">✅</td>
              <td className="p-3 border-b">Simulate card transactions</td>
            </tr>
            <tr>
              <td className="p-3 border-b">Error Injection</td>
              <td className="p-3 border-b">✅</td>
              <td className="p-3 border-b">Force failure for testing</td>
            </tr>
            <tr>
              <td className="p-3 border-b">Request Logging</td>
              <td className="p-3 border-b">✅</td>
              <td className="p-3 border-b">Capture logs in sandbox</td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Webhooks */}
      <section className="bg-white p-6 rounded-lg shadow mb-8">
        <h2 className="text-xl font-semibold mb-4">Webhook Configuration</h2>

        <form className="flex gap-3 mb-4">
          <input
            type="url"
            placeholder="https://example.com/webhook"
            className="flex-1 p-2 border rounded"
          />
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
            Add
          </button>
        </form>

        <table className="w-full text-sm table-auto border border-gray-200">
          <thead>
            <tr className="bg-gray-50 text-left">
              <th className="p-3 border-b">URL</th>
              <th className="p-3 border-b">Event</th>
              <th className="p-3 border-b">Status</th>
              <th className="p-3 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-3 border-b">https://dev.example.com/webhook</td>
              <td className="p-3 border-b">payment.success</td>
              <td className="p-3 border-b text-green-600">Active</td>
              <td className="p-3 border-b">
                <button className="text-blue-500 hover:underline mr-2">
                  Edit
                </button>
                <button className="text-red-500 hover:underline">Delete</button>
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      {/* Sample Code */}
      <section className="bg-white p-6 rounded-lg shadow mb-8">
        <h2 className="text-xl font-semibold mb-4">Sample Code</h2>
        <pre className="bg-gray-900 text-green-200 text-sm p-4 rounded overflow-x-auto">
          <code>
            {`fetch('https://api.example.com/data', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer sk_test_123456',
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({ key: 'value' })
})
.then(res => res.json())
.then(data => console.log(data));`}
          </code>
        </pre>
      </section>

      {/* Team Access */}
      <section className="bg-white p-6 rounded-lg shadow mb-8">
        <h2 className="text-xl font-semibold mb-4">Team Access</h2>
        <table className="w-full text-sm table-auto border border-gray-200">
          <thead>
            <tr className="bg-gray-50 text-left">
              <th className="p-3 border-b">Member</th>
              <th className="p-3 border-b">Role</th>
              <th className="p-3 border-b">Access</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-3 border-b">you@example.com</td>
              <td className="p-3 border-b">Owner</td>
              <td className="p-3 border-b">Full Access</td>
            </tr>
            <tr>
              <td className="p-3 border-b">dev1@company.com</td>
              <td className="p-3 border-b">Developer</td>
              <td className="p-3 border-b">Read + Write</td>
            </tr>
          </tbody>
        </table>
        <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          + Invite Member
        </button>
      </section>
    </div>
    </Suspense>
  );
}
