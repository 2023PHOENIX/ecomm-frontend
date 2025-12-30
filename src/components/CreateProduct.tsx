import { addNewProduct } from '../usecases/productFacades';
import { useState, useActionState, transition } from 'react';
import { useNavigate } from 'react-router-dom';

// Type definition based on your Java DTO
interface CreationProductRequest {
  name: string;
  skuCode: string;
  description: string;
  price: number;
  category: string;
  attributes: Record<string, any>;
}

export function CreateProduct() {
  const navigate = useNavigate();
  const [attributes, setAttributes] = useState([{ key: '', value: '' }]);

  // React 19 useActionState for handling form submission and errors
  const [error, submitAction, isPending] = useActionState(
    async (previousState: any, formData: FormData) => {
      try {
        // Construct the DTO from FormData
        const rawAttributes = attributes.reduce((acc, curr) => {
          if (curr.key) acc[curr.key] = curr.value;
          return acc;
        }, {} as Record<string, any>);

        const projectData: CreationProductRequest = {
          name: formData.get('name') as string,
          skuCode: formData.get('skuCode') as string,
          description: formData.get('description') as string,
          price: Number(formData.get('price')),
          category: formData.get('category') as string,
          attributes: rawAttributes,
        };

        // Replace with your actual API call
        console.log("Sending DTO to Backend:", projectData);
        // await api.post('/products', projectData);
        const response = await addNewProduct(projectData);
        alert(response);

        return null;
      } catch (err) {
        return "Failed to create product. Please check your inputs.";
      }
    },
    null
  );

  const addAttribute = () => setAttributes([...attributes, { key: '', value: '' }]);

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in duration-500">
      <header className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-white">Add New Inventory</h1>
        <p className="text-slate-400 mt-2">Fill in the SKU and attribute details for the global catalog.</p>
      </header>

      <form action={submitAction} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Details Card */}
        <div className="lg:col-span-2 space-y-6 bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Product Name</label>
              <input name="name" required className="admin-input" placeholder="e.g. Sony WH-1000XM5" />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">SKU Code</label>
              <input name="skuCode" required className="admin-input font-mono" placeholder="ELEC-SNY-001" />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Price (BigDecimal)</label>
              <input name="price" type="number" step="0.01" required className="admin-input" placeholder="0.00" />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2 block">Description</label>
            <textarea name="description" rows={4} required className="admin-input resize-none" placeholder="Enter detailed product specifications..." />
          </div>

          {/* Dynamic Attributes Map Section */}
          <div className="pt-4 border-t border-slate-800">
            <div className="flex justify-between items-center mb-4">
              <label className="text-xs font-bold text-indigo-400 uppercase tracking-wider">Technical Attributes (Map)</label>
              <button type="button" onClick={addAttribute} className="text-xs bg-slate-800 hover:bg-slate-700 px-3 py-1 rounded-lg transition-colors">
                + Add Attribute
              </button>
            </div>
            <div className="space-y-3">
              {attributes.map((attr, index) => (
                <div key={index} className="flex gap-3">
                  <input 
                    placeholder="Key (e.g. Color)" 
                    className="flex-1 admin-input-sm" 
                    value={attr.key}
                    onChange={(e) => {
                      const newAttr = [...attributes];
                      newAttr[index].key = e.target.value;
                      setAttributes(newAttr);
                    }}
                  />
                  <input 
                    placeholder="Value (e.g. Black)" 
                    className="flex-1 admin-input-sm" 
                    value={attr.value}
                    onChange={(e) => {
                      const newAttr = [...attributes];
                      newAttr[index].value = e.target.value;
                      setAttributes(newAttr);
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        {/* Sidebar Controls */}
        <div className="space-y-6">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl">
            <label className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 block">Product Category</label>
            <select name="category" className="admin-input mb-6">
              <option value="electronics">Electronics</option>
              <option value="lifestyle">Lifestyle</option>
              <option value="footwear">Footwear</option>
            </select>
            
            <button 
              disabled={isPending}
              type="submit" 
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-2xl shadow-lg shadow-indigo-900/20 transition-all active:scale-95 disabled:opacity-50"
            >
              {isPending ? 'Publishing...' : 'Publish Product'}
            </button>
            {error && <p className="text-red-400 text-xs mt-4 text-center">{error}</p>}
          </div>
        </div>
      </form>
    </div>
  );
}