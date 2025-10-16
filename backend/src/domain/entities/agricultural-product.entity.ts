export class AgriculturalProduct {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly description: string,
    public readonly image: string,
    public readonly price: number,
    public readonly originalPrice: number | null,
    public readonly rating: number,
    public readonly reviews: number,
    public readonly category: string,
    public readonly brandId: string,
    public readonly brandName: string,
    public readonly composition: string[], // NPK values, active ingredients, etc.
    public readonly applicationMethod: string[], // Spray, Soil Application, Seed Treatment, etc.
    public readonly cropTypes: string[], // Wheat, Rice, Cotton, etc.
    public readonly isOrganic: boolean,
    public readonly isCertified: boolean,
    public readonly season: string, // Kharif, Rabi, Summer
    public readonly shelfLife: number, // months
    public readonly unit: string, // per kg, per litre, per bag
    public readonly packSizes: number[], // Available pack sizes
    public readonly isAvailable: boolean = true,
    public readonly isFeatured: boolean = false,
    public readonly isPopular: boolean = false,
    public readonly createdAt: Date = new Date(),
    public readonly updatedAt: Date = new Date(),
  ) {}

  public update(updates: Partial<Omit<AgriculturalProduct, 'id' | 'brandId' | 'createdAt'>>): AgriculturalProduct {
    return new AgriculturalProduct(
      this.id,
      updates.name ?? this.name,
      updates.description ?? this.description,
      updates.image ?? this.image,
      updates.price ?? this.price,
      updates.originalPrice ?? this.originalPrice,
      updates.rating ?? this.rating,
      updates.reviews ?? this.reviews,
      updates.category ?? this.category,
      this.brandId,
      updates.brandName ?? this.brandName,
      updates.composition ?? this.composition,
      updates.applicationMethod ?? this.applicationMethod,
      updates.cropTypes ?? this.cropTypes,
      updates.isOrganic ?? this.isOrganic,
      updates.isCertified ?? this.isCertified,
      updates.season ?? this.season,
      updates.shelfLife ?? this.shelfLife,
      updates.unit ?? this.unit,
      updates.packSizes ?? this.packSizes,
      updates.isAvailable ?? this.isAvailable,
      updates.isFeatured ?? this.isFeatured,
      updates.isPopular ?? this.isPopular,
      this.createdAt,
      new Date(),
    );
  }

  public updateRating(newRating: number): AgriculturalProduct {
    const totalRating = (this.rating * this.reviews + newRating) / (this.reviews + 1);
    return this.update({ 
      rating: Math.round(totalRating * 10) / 10, 
      reviews: this.reviews + 1 
    });
  }

  public toggleAvailability(): AgriculturalProduct {
    return this.update({ isAvailable: !this.isAvailable });
  }

  public markAsFeatured(): AgriculturalProduct {
    return this.update({ isFeatured: true });
  }

  public markAsPopular(): AgriculturalProduct {
    return this.update({ isPopular: true });
  }
}

export class AgriculturalCategory {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly description: string,
    public readonly image: string,
    public readonly icon: string,
    public readonly color: string, // Theme color for the category
    public readonly parentCategory: string | null, // For subcategories
    public readonly isActive: boolean = true,
    public readonly sortOrder: number = 0,
    public readonly createdAt: Date = new Date(),
  ) {}

  public update(name?: string, description?: string, image?: string, icon?: string, color?: string, sortOrder?: number): AgriculturalCategory {
    return new AgriculturalCategory(
      this.id,
      name ?? this.name,
      description ?? this.description,
      image ?? this.image,
      icon ?? this.icon,
      color ?? this.color,
      this.parentCategory,
      this.isActive,
      sortOrder ?? this.sortOrder,
      this.createdAt,
    );
  }

  public toggleStatus(): AgriculturalCategory {
    return new AgriculturalCategory(
      this.id,
      this.name,
      this.description,
      this.image,
      this.icon,
      this.color,
      this.parentCategory,
      !this.isActive,
      this.sortOrder,
      this.createdAt,
    );
  }
}

export class AgriculturalBrand {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly description: string,
    public readonly logo: string,
    public readonly website: string | null,
    public readonly contactNumber: string | null,
    public readonly specializations: string[], // Seeds, Fertilizers, Pesticides, etc.
    public readonly certifications: string[], // ISO, Organic, etc.
    public readonly isVerified: boolean = false,
    public readonly rating: number = 0,
    public readonly totalProducts: number = 0,
    public readonly isActive: boolean = true,
    public readonly createdAt: Date = new Date(),
  ) {}

  public update(updates: Partial<Omit<AgriculturalBrand, 'id' | 'createdAt'>>): AgriculturalBrand {
    return new AgriculturalBrand(
      this.id,
      updates.name ?? this.name,
      updates.description ?? this.description,
      updates.logo ?? this.logo,
      updates.website ?? this.website,
      updates.contactNumber ?? this.contactNumber,
      updates.specializations ?? this.specializations,
      updates.certifications ?? this.certifications,
      updates.isVerified ?? this.isVerified,
      updates.rating ?? this.rating,
      updates.totalProducts ?? this.totalProducts,
      updates.isActive ?? this.isActive,
      this.createdAt,
    );
  }

  public verify(): AgriculturalBrand {
    return this.update({ isVerified: true });
  }

  public updateRating(newRating: number): AgriculturalBrand {
    return this.update({ rating: newRating });
  }

  public incrementProductCount(): AgriculturalBrand {
    return this.update({ totalProducts: this.totalProducts + 1 });
  }
}