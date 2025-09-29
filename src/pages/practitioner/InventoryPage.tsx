import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Alert, AlertDescription } from '../../components/ui/alert';
import { useToast } from '../../hooks/use-toast';
import { 
  Package, 
  Search, 
  AlertTriangle, 
  Info,
  CheckCircle,
  XCircle,
  Clock
} from 'lucide-react';

interface InventoryItem {
  id: string;
  name: string;
  category: 'oils' | 'herbs' | 'equipment' | 'consumables';
  quantity: number;
  unit: string;
  minStock: number;
  lastRestocked: string;
  expiryDate?: string;
  status: 'available' | 'low-stock' | 'out-of-stock' | 'requested';
  usedInTherapies: string[];
}

interface SupplyRequest {
  id: string;
  itemName: string;
  quantity: number;
  unit: string;
  requestDate: string;
  status: 'pending' | 'approved' | 'fulfilled';
  notes: string;
}

const PractitionerInventoryPage: React.FC = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  // Mock inventory data - read-only view for practitioners
  const inventory: InventoryItem[] = [
    {
      id: '1',
      name: 'Sesame Oil (Tila Taila)',
      category: 'oils',
      quantity: 15,
      unit: 'liters',
      minStock: 10,
      lastRestocked: '2024-03-01',
      expiryDate: '2025-03-01',
      status: 'available',
      usedInTherapies: ['Abhyanga', 'Shirodhara']
    },
    {
      id: '2',
      name: 'Bala Taila',
      category: 'oils',
      quantity: 8,
      unit: 'liters',
      minStock: 5,
      lastRestocked: '2024-02-15',
      expiryDate: '2025-02-15',
      status: 'available',
      usedInTherapies: ['Kati Basti', 'Janu Basti']
    },
    {
      id: '3',
      name: 'Dashamoola Powder',
      category: 'herbs',
      quantity: 3,
      unit: 'kg',
      minStock: 5,
      lastRestocked: '2024-01-20',
      status: 'low-stock',
      usedInTherapies: ['Basti', 'Nasya']
    },
    {
      id: '4',
      name: 'Cotton Towels',
      category: 'consumables',
      quantity: 50,
      unit: 'pieces',
      minStock: 30,
      lastRestocked: '2024-03-10',
      status: 'available',
      usedInTherapies: ['All Therapies']
    },
    {
      id: '5',
      name: 'Triphala Churna',
      category: 'herbs',
      quantity: 0,
      unit: 'kg',
      minStock: 3,
      lastRestocked: '2024-01-10',
      status: 'out-of-stock',
      usedInTherapies: ['Virechana', 'Basti']
    }
  ];

  const [supplyRequests, setSupplyRequests] = useState<SupplyRequest[]>([
    {
      id: '1',
      itemName: 'Triphala Churna',
      quantity: 5,
      unit: 'kg',
      requestDate: '2024-03-15',
      status: 'pending',
      notes: 'Urgent: Required for upcoming Virechana treatments'
    },
    {
      id: '2',
      itemName: 'Nasya Oil',
      quantity: 2,
      unit: 'liters',
      requestDate: '2024-03-14',
      status: 'approved',
      notes: 'For next week\'s appointments'
    }
  ]);

  const [requestForm, setRequestForm] = useState({
    itemName: '',
    quantity: '',
    unit: '',
    notes: ''
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'available':
        return <Badge className="bg-green-500/10 text-green-600 border-green-500/20">Available</Badge>;
      case 'low-stock':
        return <Badge className="bg-yellow-500/10 text-yellow-600 border-yellow-500/20">Low Stock</Badge>;
      case 'out-of-stock':
        return <Badge className="bg-red-500/10 text-red-600 border-red-500/20">Out of Stock</Badge>;
      case 'requested':
        return <Badge className="bg-blue-500/10 text-blue-600 border-blue-500/20">Requested</Badge>;
      case 'pending':
        return <Badge className="bg-orange-500/10 text-orange-600 border-orange-500/20">Pending</Badge>;
      case 'approved':
        return <Badge className="bg-indigo-500/10 text-indigo-600 border-indigo-500/20">Approved</Badge>;
      case 'fulfilled':
        return <Badge className="bg-green-500/10 text-green-600 border-green-500/20">Fulfilled</Badge>;
      default:
        return null;
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'oils':
        return '🧴';
      case 'herbs':
        return '🌿';
      case 'equipment':
        return '⚕️';
      case 'consumables':
        return '🧻';
      default:
        return '📦';
    }
  };

  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleRequestSupplies = () => {
    if (requestForm.itemName && requestForm.quantity && requestForm.unit) {
      const newRequest: SupplyRequest = {
        id: Date.now().toString(),
        itemName: requestForm.itemName,
        quantity: parseInt(requestForm.quantity),
        unit: requestForm.unit,
        requestDate: new Date().toISOString().split('T')[0],
        status: 'pending',
        notes: requestForm.notes
      };
      
      setSupplyRequests([...supplyRequests, newRequest]);
      setRequestForm({ itemName: '', quantity: '', unit: '', notes: '' });
      
      toast({
        title: "Request Submitted",
        description: "Your supply request has been sent to the admin",
      });
    }
  };

  const availableItems = inventory.filter(i => i.status === 'available').length;
  const lowStockItems = inventory.filter(i => i.status === 'low-stock').length;
  const outOfStockItems = inventory.filter(i => i.status === 'out-of-stock').length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Inventory</h1>
        <p className="text-muted-foreground mt-2">
          View available supplies and request items
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Available Items</p>
                <p className="text-2xl font-bold text-green-600">{availableItems}</p>
              </div>
              <CheckCircle className="h-8 w-8 text-green-600 opacity-50" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Low Stock</p>
                <p className="text-2xl font-bold text-yellow-600">{lowStockItems}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-yellow-600 opacity-50" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Out of Stock</p>
                <p className="text-2xl font-bold text-red-600">{outOfStockItems}</p>
              </div>
              <XCircle className="h-8 w-8 text-red-600 opacity-50" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending Requests</p>
                <p className="text-2xl font-bold text-orange-600">
                  {supplyRequests.filter(r => r.status === 'pending').length}
                </p>
              </div>
              <Clock className="h-8 w-8 text-orange-600 opacity-50" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="inventory" className="space-y-4">
        <TabsList>
          <TabsTrigger value="inventory">Current Inventory</TabsTrigger>
          <TabsTrigger value="requests">Supply Requests</TabsTrigger>
        </TabsList>

        <TabsContent value="inventory">
          <Card>
            <CardHeader>
              <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
                <CardTitle>Available Supplies</CardTitle>
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search items..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 w-full md:w-64"
                    />
                  </div>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="px-3 py-2 border rounded-md bg-background"
                  >
                    <option value="all">All Categories</option>
                    <option value="oils">Oils</option>
                    <option value="herbs">Herbs</option>
                    <option value="equipment">Equipment</option>
                    <option value="consumables">Consumables</option>
                  </select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Alert className="mb-4">
                <Info className="h-4 w-4" />
                <AlertDescription>
                  Contact the admin to request supplies that are low or out of stock.
                </AlertDescription>
              </Alert>
              
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Item</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Available Quantity</TableHead>
                    <TableHead>Used In</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredInventory.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <span className="text-lg">{getCategoryIcon(item.category)}</span>
                          <div>
                            <p className="font-medium">{item.name}</p>
                            {item.expiryDate && (
                              <p className="text-xs text-muted-foreground">
                                Expires: {new Date(item.expiryDate).toLocaleDateString()}
                              </p>
                            )}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">
                          {item.category}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <span>{item.quantity} {item.unit}</span>
                          {item.quantity <= item.minStock && item.quantity > 0 && (
                            <AlertTriangle className="h-4 w-4 text-yellow-600" />
                          )}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm text-muted-foreground">
                          {item.usedInTherapies.join(', ')}
                        </div>
                      </TableCell>
                      <TableCell>{getStatusBadge(item.status)}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="requests">
          <div className="space-y-6">
            {/* Request Form */}
            <Card>
              <CardHeader>
                <CardTitle>Request Supplies</CardTitle>
                <CardDescription>
                  Submit a request for items that are running low or needed for treatments
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium">Item Name</label>
                    <Input
                      placeholder="e.g., Sesame Oil"
                      value={requestForm.itemName}
                      onChange={(e) => setRequestForm({ ...requestForm, itemName: e.target.value })}
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-sm font-medium">Quantity</label>
                      <Input
                        type="number"
                        placeholder="Amount"
                        value={requestForm.quantity}
                        onChange={(e) => setRequestForm({ ...requestForm, quantity: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium">Unit</label>
                      <Input
                        placeholder="e.g., liters"
                        value={requestForm.unit}
                        onChange={(e) => setRequestForm({ ...requestForm, unit: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="md:col-span-2">
                    <label className="text-sm font-medium">Notes</label>
                    <Input
                      placeholder="Additional information or urgency..."
                      value={requestForm.notes}
                      onChange={(e) => setRequestForm({ ...requestForm, notes: e.target.value })}
                    />
                  </div>
                  <div className="md:col-span-2">
                    <Button onClick={handleRequestSupplies} className="btn-gradient-primary">
                      Submit Request
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Requests History */}
            <Card>
              <CardHeader>
                <CardTitle>Your Supply Requests</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Item</TableHead>
                      <TableHead>Quantity</TableHead>
                      <TableHead>Request Date</TableHead>
                      <TableHead>Notes</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {supplyRequests.map((request) => (
                      <TableRow key={request.id}>
                        <TableCell className="font-medium">{request.itemName}</TableCell>
                        <TableCell>{request.quantity} {request.unit}</TableCell>
                        <TableCell>{new Date(request.requestDate).toLocaleDateString()}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {request.notes}
                        </TableCell>
                        <TableCell>{getStatusBadge(request.status)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default PractitionerInventoryPage;