import { Card, CardHeader, Button } from '../components/ui';
import { Plus, Stethoscope } from 'lucide-react';

export function Treatments() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Treatments</h1>
          <p className="text-sm text-gray-500 mt-1">
            Manage treatment plans and procedures
          </p>
        </div>
        <Button>
          <Plus className="w-4 h-4" />
          New Treatment Plan
        </Button>
      </div>

      <Card>
        <div className="text-center py-12">
          <Stethoscope className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">Treatment Management</h3>
          <p className="text-gray-500 max-w-md mx-auto">
            Create and manage treatment plans for your patients. Track procedures,
            monitor progress, and maintain comprehensive treatment records.
          </p>
          <Button className="mt-6">Get Started</Button>
        </div>
      </Card>
    </div>
  );
}
