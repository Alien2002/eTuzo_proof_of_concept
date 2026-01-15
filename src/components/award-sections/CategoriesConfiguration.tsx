import { useEffect, useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Plus, Trash2, GripVertical, ChevronDown, ChevronRight } from 'lucide-react';
import type { Category, Subcategory } from '../../types/award';

interface CategoriesConfigurationProps {
  data: Category[];
  onChange: (data: Category[]) => void;
  onValidate: (isValid: boolean) => void;
}

export function CategoriesConfiguration({ data, onChange, onValidate }: CategoriesConfigurationProps) {
  const [categories, setCategories] = useState<Category[]>(data);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set());

  useEffect(() => {
    const isValid = categories.length > 0 && categories.every(cat => cat.name.trim());
    onValidate(isValid);
  }, [categories, onValidate]);

  const addCategory = () => {
    const newCategory: Category = {
      id: `cat-${Date.now()}`,
      name: '',
      description: '',
      order: categories.length,
      subcategories: []
    };
    const updated = [...categories, newCategory];
    setCategories(updated);
    onChange(updated);
    setExpandedCategories(prev => new Set([...prev, newCategory.id]));
  };

  const updateCategory = (id: string, field: keyof Category, value: any) => {
    const updated = categories.map(cat =>
      cat.id === id ? { ...cat, [field]: value } : cat
    );
    setCategories(updated);
    onChange(updated);
  };

  const deleteCategory = (id: string) => {
    const updated = categories.filter(cat => cat.id !== id);
    setCategories(updated);
    onChange(updated);
  };

  const addSubcategory = (categoryId: string) => {
    const newSubcategory: Subcategory = {
      id: `subcat-${Date.now()}`,
      name: '',
      description: '',
      mandatory: false
    };
    const updated = categories.map(cat =>
      cat.id === categoryId
        ? { ...cat, subcategories: [...cat.subcategories, newSubcategory] }
        : cat
    );
    setCategories(updated);
    onChange(updated);
  };

  const updateSubcategory = (categoryId: string, subcategoryId: string, field: keyof Subcategory, value: any) => {
    const updated = categories.map(cat =>
      cat.id === categoryId
        ? {
            ...cat,
            subcategories: cat.subcategories.map(sub =>
              sub.id === subcategoryId ? { ...sub, [field]: value } : sub
            )
          }
        : cat
    );
    setCategories(updated);
    onChange(updated);
  };

  const deleteSubcategory = (categoryId: string, subcategoryId: string) => {
    const updated = categories.map(cat =>
      cat.id === categoryId
        ? {
            ...cat,
            subcategories: cat.subcategories.filter(sub => sub.id !== subcategoryId)
          }
        : cat
    );
    setCategories(updated);
    onChange(updated);
  };

  const toggleExpanded = (categoryId: string) => {
    setExpandedCategories(prev => {
      const next = new Set(prev);
      if (next.has(categoryId)) {
        next.delete(categoryId);
      } else {
        next.add(categoryId);
      }
      return next;
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900">Categories Configuration</h2>
        <p className="mt-1 text-sm text-gray-600">
          Define award categories and optional subcategories. Categories help organize nominations and voting.
        </p>
      </div>

      <div className="space-y-4">
        {categories.map((category, index) => {
          const isExpanded = expandedCategories.has(category.id);
          
          return (
            <div key={category.id} className="border border-gray-200 rounded-lg bg-white">
              {/* Category Header */}
              <div className="p-4 bg-gray-50 border-b border-gray-200">
                <div className="flex items-start gap-3">
                  <button
                    type="button"
                    className="mt-1 text-gray-400 hover:text-gray-600 cursor-move"
                  >
                    <GripVertical className="w-5 h-5" />
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => toggleExpanded(category.id)}
                    className="mt-1 text-gray-600 hover:text-gray-900"
                  >
                    {isExpanded ? (
                      <ChevronDown className="w-5 h-5" />
                    ) : (
                      <ChevronRight className="w-5 h-5" />
                    )}
                  </button>

                  <div className="flex-1 space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-gray-500 min-w-[80px]">
                        Category {index + 1}
                      </span>
                      <Input
                        value={category.name}
                        onChange={(e) => updateCategory(category.id, 'name', e.target.value)}
                        placeholder="Category name (e.g., Best Innovation)"
                        className="flex-1"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteCategory(category.id)}
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                    
                    {isExpanded && (
                      <Textarea
                        value={category.description}
                        onChange={(e) => updateCategory(category.id, 'description', e.target.value)}
                        placeholder="Brief description of this category..."
                        rows={2}
                      />
                    )}
                  </div>
                </div>
              </div>

              {/* Subcategories */}
              {isExpanded && (
                <div className="p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <Label className="text-sm font-medium text-gray-700">
                      Subcategories (Optional)
                    </Label>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => addSubcategory(category.id)}
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Subcategory
                    </Button>
                  </div>

                  {category.subcategories.length > 0 && (
                    <div className="space-y-2 pl-8">
                      {category.subcategories.map((subcategory, subIndex) => (
                        <div key={subcategory.id} className="border border-gray-200 rounded-md p-3 bg-gray-50">
                          <div className="space-y-2">
                            <div className="flex items-center gap-3">
                              <span className="text-xs font-medium text-gray-500 min-w-[60px]">
                                Sub {subIndex + 1}
                              </span>
                              <Input
                                value={subcategory.name}
                                onChange={(e) => updateSubcategory(category.id, subcategory.id, 'name', e.target.value)}
                                placeholder="Subcategory name"
                                className="flex-1"
                              />
                              <label className="flex items-center gap-2 text-sm whitespace-nowrap">
                                <input
                                  type="checkbox"
                                  checked={subcategory.mandatory}
                                  onChange={(e) => updateSubcategory(category.id, subcategory.id, 'mandatory', e.target.checked)}
                                  className="rounded border-gray-300"
                                />
                                <span className="text-gray-700">Mandatory</span>
                              </label>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => deleteSubcategory(category.id, subcategory.id)}
                                className="text-red-600 hover:text-red-700"
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                            <Textarea
                              value={subcategory.description}
                              onChange={(e) => updateSubcategory(category.id, subcategory.id, 'description', e.target.value)}
                              placeholder="Brief description..."
                              rows={1}
                              className="text-sm"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}

        <Button onClick={addCategory} className="w-full" variant="outline">
          <Plus className="w-4 h-4 mr-2" />
          Add Category
        </Button>
      </div>
    </div>
  );
}
