"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Home, Briefcase, CreditCard, Plus, Edit2, Trash2, Save, X } from "lucide-react";

interface Address {
  id: string;
  type: "home" | "work" | "billing";
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

interface AddressesPanelProps {
  initialAddresses: Address[];
}

export default function AddressesPanel({ initialAddresses }: AddressesPanelProps) {
  const [addresses, setAddresses] = useState<Address[]>(initialAddresses);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState<Partial<Address>>({});

  const addressTypeConfig = {
    home: { icon: Home, label: "Home Address", color: "text-blue-500" },
    work: { icon: Briefcase, label: "Work Address", color: "text-purple-500" },
    billing: { icon: CreditCard, label: "Billing Address", color: "text-green-500" },
  };

  const handleEdit = (address: Address) => {
    setEditingId(address.id);
    setFormData(address);
  };

  const handleAdd = () => {
    setIsAdding(true);
    setFormData({ type: "home", street: "", city: "", state: "", zipCode: "", country: "" });
  };

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    if (isAdding) {
      const newAddress: Address = {
        id: Date.now().toString(),
        ...(formData as Omit<Address, "id">),
      };
      setAddresses([...addresses, newAddress]);
      setIsAdding(false);
    } else if (editingId) {
      setAddresses(addresses.map((addr) => 
        addr.id === editingId ? { ...addr, ...formData } : addr
      ));
      setEditingId(null);
    }
    
    setFormData({});
    setIsSaving(false);
  };

  const handleCancel = () => {
    setEditingId(null);
    setIsAdding(false);
    setFormData({});
  };

  const handleDelete = async (id: string) => {
    if (confirm("Are you sure you want to delete this address?")) {
      setAddresses(addresses.filter((addr) => addr.id !== id));
    }
  };

  const renderAddressForm = () => (
    <div className="space-y-4">
      <div>
        <label className="text-xs font-medium text-text mb-2 block">Address Type</label>
        <select
          value={formData.type || "home"}
          onChange={(e) => setFormData({ ...formData, type: e.target.value as Address["type"] })}
          className="w-full px-4 py-2 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20"
        >
          <option value="home">Home</option>
          <option value="work">Work</option>
          <option value="billing">Billing</option>
        </select>
      </div>
      <div>
        <label className="text-xs font-medium text-text mb-2 block">Street Address</label>
        <input
          type="text"
          value={formData.street || ""}
          onChange={(e) => setFormData({ ...formData, street: e.target.value })}
          className="w-full px-4 py-2 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20"
          placeholder="123 Main Street"
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-medium text-text mb-2 block">City</label>
          <input
            type="text"
            value={formData.city || ""}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            className="w-full px-4 py-2 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20"
            placeholder="New York"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-text mb-2 block">State</label>
          <input
            type="text"
            value={formData.state || ""}
            onChange={(e) => setFormData({ ...formData, state: e.target.value })}
            className="w-full px-4 py-2 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20"
            placeholder="NY"
          />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-medium text-text mb-2 block">ZIP Code</label>
          <input
            type="text"
            value={formData.zipCode || ""}
            onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
            className="w-full px-4 py-2 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20"
            placeholder="10001"
          />
        </div>
        <div>
          <label className="text-xs font-medium text-text mb-2 block">Country</label>
          <input
            type="text"
            value={formData.country || ""}
            onChange={(e) => setFormData({ ...formData, country: e.target.value })}
            className="w-full px-4 py-2 text-sm border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-cta/20"
            placeholder="United States"
          />
        </div>
      </div>
      <div className="flex gap-3 pt-3">
        <button
          onClick={handleSave}
          disabled={isSaving}
          className="flex items-center gap-1.5 text-sm font-semibold px-5 py-2.5 rounded-full bg-cta text-white hover:bg-cta-hover transition-colors disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          {isSaving ? "Saving..." : "Save Address"}
        </button>
        <button
          onClick={handleCancel}
          disabled={isSaving}
          className="text-sm font-semibold px-5 py-2.5 rounded-full bg-bg text-text hover:bg-border-light transition-colors"
        >
          Cancel
        </button>
      </div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl shadow-sm p-5"
    >
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="font-heading text-xl font-semibold text-text">Saved Addresses</h2>
          <p className="text-xs text-muted mt-1">Manage your delivery and billing addresses</p>
        </div>
        {!isAdding && !editingId && (
          <button
            onClick={handleAdd}
            className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-full bg-cta text-white hover:bg-cta-hover transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Address
          </button>
        )}
      </div>

      <div className="space-y-4">
        {addresses.map((address) => {
          const config = addressTypeConfig[address.type];
          const Icon = config.icon;
          const isEditing = editingId === address.id;

          return (
            <div key={address.id} className="border border-border-light rounded-lg p-4">
              {isEditing ? (
                renderAddressForm()
              ) : (
                <>
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full bg-bg flex items-center justify-center ${config.color}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-text">{config.label}</p>
                        <p className="text-xs text-muted">{address.type.charAt(0).toUpperCase() + address.type.slice(1)}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(address)}
                        className="p-1.5 rounded-lg hover:bg-bg transition-colors"
                      >
                        <Edit2 className="w-4 h-4 text-muted" />
                      </button>
                      <button
                        onClick={() => handleDelete(address.id)}
                        className="p-1.5 rounded-lg hover:bg-error/10 transition-colors"
                      >
                        <Trash2 className="w-4 h-4 text-error" />
                      </button>
                    </div>
                  </div>
                  <div className="text-sm text-text space-y-1">
                    <p>{address.street}</p>
                    <p>{address.city}, {address.state} {address.zipCode}</p>
                    <p>{address.country}</p>
                  </div>
                </>
              )}
            </div>
          );
        })}

        {isAdding && (
          <div className="border border-border-light rounded-lg p-4">
            {renderAddressForm()}
          </div>
        )}

        {addresses.length === 0 && !isAdding && (
          <div className="text-center py-8">
            <p className="text-sm text-muted">No addresses saved yet</p>
          </div>
        )}
      </div>
    </motion.div>
  );
}
