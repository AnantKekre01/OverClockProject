import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '../../components/ui/dialog';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { Textarea } from '../../components/ui/textarea';
import { useToast } from '../../hooks/use-toast';
import { 
  Package, 
  Plus, 
  Search, 
  AlertTriangle, 
  Edit, 
  Trash2,
  TrendingUp,
  TrendingDown,
  CheckCircle,
  XCircle
} from 'lucide-react';

interface InventoryItem {
  id: string;
  name: string;
  category: 'oils' | 'herbs' | 'equipment' | 'consumables';
  quantity: number;
  unit: string;
  minStock: number;
  supplier: string;
  lastRestocked: string;
  expiryDate?: string;
  cost: number;
  status: 'in-stock' | 'low-stock' | 'out-of-stock';
}

const InventoryPage: React.FC = () => {
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
  
  // Mock inventory data for Panchakarma supplies
  const [inventory, setInventory] = useState<InventoryItem[]>([
    {
      id: '1',
      name: 'Sesame Oil (Tila Taila)',
      category: 'oils',
      quantity: 15,
      unit: 'liters',
      minStock: 10,
      supplier: 'Ayurvedic Suppliers Ltd',
      lastRestocked: '2024-03-01',
      expiryDate: '2025-03-01',
      cost: 250,
      status: 'in-stock'
    },
    {
      id: '2',
      name: 'Bala Taila',
      category: 'oils',
      quantity: 8,
      unit: 'liters',
      minStock: 5,
      supplier: 'Kerala Ayurveda',
      lastRestocked: '2024-02-15',
      expiryDate: '2025-02-15',
      cost: 450,
      status: 'in-stock'
    },
    {
      id: '3',
      name: 'Dashamoola Powder',
      category: 'herbs',
      quantity: 3,
      unit: 'kg',
      minStock: 5,
      supplier: 'Herbal India',
      lastRestocked: '2024-01-20',
      cost: 180,
      status: 'low-stock'
    },
    {
      id: '4',
      name: 'Cotton Towels',
      category: 'consumables',
      quantity: 50,
      unit: 'pieces',
      minStock: 30,
      supplier: 'Medical Supplies Co',
      lastRestocked: '2024-03-10',
      cost: 20,
      status: 'in-stock'
    },
    {
      id: '5',
      name: 'Enema Equipment Set',
      category: 'equipment',
      quantity: 10,
      unit: 'sets',
      minStock: 5,
      supplier: 'Medical Equipment Pro',
      lastRestocked: '2024-02-01',
      cost: 150,
      status: 'in-stock'
    },
    {
      id: '6',
      name: 'Triphala Churna',
      category: 'herbs',
      quantity: 0,
      unit: 'kg',
      minStock: 3,
      supplier: 'Herbal India',
      lastRestocked: '2024-01-10',
      cost: 120,
      status: 'out-of-stock'
    }
  ]);

  const [newItem, setNewItem] = useState<Partial<InventoryItem>>({
    name: '',
    category: 'oils',
    quantity: 0,
    unit: '',
    minStock: 0,
    supplier: '',
    cost: 0
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'in-stock':
        return <Badge className="bg-green-500/10 text-green-600 border-green-500/20">In Stock</Badge>;
      case 'low-stock':
        return <Badge className="bg-yellow-500/10 text-yellow-600 border-yellow-500/20">Low Stock</Badge>;
      case 'out-of-stock':
        return <Badge className="bg-red-500/10 text-red-600 border-red-500/20">Out of Stock</Badge>;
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
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.supplier.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddItem = () => {
    if (newItem.name && newItem.quantity !== undefined && newItem.unit && newItem.supplier) {
      const item: InventoryItem = {
        id: Date.now().toString(),
        name: newItem.name,
        category: newItem.category as 'oils' | 'herbs' | 'equipment' | 'consumables',
        quantity: newItem.quantity,
        unit: newItem.unit,
        minStock: newItem.minStock || 0,
        supplier: newItem.supplier,
        lastRestocked: new Date().toISOString().split('T')[0],
        cost: newItem.cost || 0,
        status: newItem.quantity > (newItem.minStock || 0) ? 'in-stock' : 
                newItem.quantity > 0 ? 'low-stock' : 'out-of-stock'
      };
      
      setInventory([...inventory, item]);
      setIsAddDialogOpen(false);
      setNewItem({
        name: '',
        category: 'oils',
        quantity: 0,
        unit: '',
        minStock: 0,
        supplier: '',
        cost: 0
      });
      
      toast({
        title: "Item Added",
        description: `${item.name} has been added to inventory`,
      });
    }
  };

  const handleDeleteItem = (id: string) => {
    setInventory(inventory.filter(item => item.id !== id));
    toast({
      title: "Item Deleted",
      description: "The item has been removed from inventory",
    });
  };

  const handleUpdateStock = (id: string, newQuantity: number) => {
    setInventory(inventory.map(item => {
      if (item.id === id) {
        const status = newQuantity > item.minStock ? 'in-stock' : 
                      newQuantity > 0 ? 'low-stock' : 'out-of-stock';
        return { ...item, quantity: newQuantity, status };
      }
      return item;
    }));
    toast({
      title: "Stock Updated",
      description: "Inventory quantity has been updated",
    });
  };

  const inventoryStats = {
    totalItems: inventory.length,
    lowStock: inventory.filter(i => i.status === 'low-stock').length,
    outOfStock: inventory.filter(i => i.status === 'out-of-stock').length,
    totalValue: inventory.reduce((sum, item) => sum + (item.quantity * item.cost), 0)
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Inventory Management</h1>
        <p className="text-muted-foreground mt-2">
          Manage Panchakarma supplies and medical equipment
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Items</p>
                <p className="text-2xl font-bold">{inventoryStats.totalItems}</p>
              </div>
              <Package className="h-8 w-8 text-primary opacity-50" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Low Stock Items</p>
                <p className="text-2xl font-bold text-yellow-600">{inventoryStats.lowStock}</p>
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
                <p className="text-2xl font-bold text-red-600">{inventoryStats.outOfStock}</p>
              </div>
              <XCircle className="h-8 w-8 text-red-600 opacity-50" />
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Value</p>
                <p className="text-2xl font-bold">₹{inventoryStats.totalValue.toLocaleString()}</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-600 opacity-50" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Inventory Table */}
      <Card>
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
            <CardTitle>Inventory Items</CardTitle>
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
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-full md:w-40">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="oils">Oils</SelectItem>
                  <SelectItem value="herbs">Herbs</SelectItem>
                  <SelectItem value="equipment">Equipment</SelectItem>
                  <SelectItem value="consumables">Consumables</SelectItem>
                </SelectContent>
              </Select>
              <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="btn-gradient-primary">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Item
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add New Inventory Item</DialogTitle>
                    <DialogDescription>
                      Add a new item to your Panchakarma inventory
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="name">Item Name</Label>
                      <Input
                        id="name"
                        value={newItem.name}
                        onChange={(e) => setNewItem({ ...newItem, name: e.target.value })}
                        placeholder="e.g., Sesame Oil"
                      />
                    </div>
                    <div>
                      <Label htmlFor="category">Category</Label>
                      <Select 
                        value={newItem.category} 
                        onValueChange={(value) => setNewItem({ ...newItem, category: value as any })}
                      >
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="oils">Oils</SelectItem>
                          <SelectItem value="herbs">Herbs</SelectItem>
                          <SelectItem value="equipment">Equipment</SelectItem>
                          <SelectItem value="consumables">Consumables</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="quantity">Quantity</Label>
                        <Input
                          id="quantity"
                          type="number"
                          value={newItem.quantity}
                          onChange={(e) => setNewItem({ ...newItem, quantity: parseInt(e.target.value) })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="unit">Unit</Label>
                        <Input
                          id="unit"
                          value={newItem.unit}
                          onChange={(e) => setNewItem({ ...newItem, unit: e.target.value })}
                          placeholder="e.g., liters, kg"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="minStock">Min Stock Level</Label>
                        <Input
                          id="minStock"
                          type="number"
                          value={newItem.minStock}
                          onChange={(e) => setNewItem({ ...newItem, minStock: parseInt(e.target.value) })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="cost">Cost per Unit</Label>
                        <Input
                          id="cost"
                          type="number"
                          value={newItem.cost}
                          onChange={(e) => setNewItem({ ...newItem, cost: parseFloat(e.target.value) })}
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="supplier">Supplier</Label>
                      <Input
                        id="supplier"
                        value={newItem.supplier}
                        onChange={(e) => setNewItem({ ...newItem, supplier: e.target.value })}
                        placeholder="Supplier name"
                      />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                      Cancel
                    </Button>
                    <Button onClick={handleAddItem} className="btn-gradient-primary">
                      Add Item
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Item</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Min Stock</TableHead>
                <TableHead>Supplier</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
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
                      {item.quantity <= item.minStock && (
                        <AlertTriangle className="h-4 w-4 text-yellow-600" />
                      )}
                    </div>
                  </TableCell>
                  <TableCell>{item.minStock} {item.unit}</TableCell>
                  <TableCell>{item.supplier}</TableCell>
                  <TableCell>{getStatusBadge(item.status)}</TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          const newQty = prompt(`Update quantity for ${item.name}:`, item.quantity.toString());
                          if (newQty !== null) {
                            handleUpdateStock(item.id, parseInt(newQty));
                          }
                        }}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleDeleteItem(item.id)}
                      >
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default InventoryPage;