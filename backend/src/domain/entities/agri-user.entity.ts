export class User {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly email: string,
    public readonly phone: string,
    public readonly password?: string,
    public readonly avatar?: string,
    public readonly farms?: Farm[],
    public readonly userType: UserType = UserType.FARMER,
    public readonly isVerified: boolean = false,
    public readonly isActive: boolean = true,
    public readonly createdAt: Date = new Date(),
    public readonly updatedAt: Date = new Date(),
  ) {}

  public updateProfile(name?: string, phone?: string, avatar?: string): User {
    return new User(
      this.id,
      name ?? this.name,
      this.email,
      phone ?? this.phone,
      this.password,
      avatar ?? this.avatar,
      this.farms,
      this.userType,
      this.isVerified,
      this.isActive,
      this.createdAt,
      new Date(),
    );
  }

  public addFarm(farm: Farm): User {
    const updatedFarms = [...(this.farms || []), farm];
    return new User(
      this.id,
      this.name,
      this.email,
      this.phone,
      this.password,
      this.avatar,
      updatedFarms,
      this.userType,
      this.isVerified,
      this.isActive,
      this.createdAt,
      new Date(),
    );
  }

  public verify(): User {
    return new User(
      this.id,
      this.name,
      this.email,
      this.phone,
      this.password,
      this.avatar,
      this.farms,
      this.userType,
      true,
      this.isActive,
      this.createdAt,
      new Date(),
    );
  }

  public deactivate(): User {
    return new User(
      this.id,
      this.name,
      this.email,
      this.phone,
      this.password,
      this.avatar,
      this.farms,
      this.userType,
      this.isVerified,
      false,
      this.createdAt,
      new Date(),
    );
  }
}

export class Farm {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly address: string,
    public readonly latitude: number,
    public readonly longitude: number,
    public readonly size: number, // in acres
    public readonly soilType: string,
    public readonly currentCrops: string[],
    public readonly farmingType: FarmingType,
    public readonly irrigationType: IrrigationType,
    public readonly isDefault: boolean = false,
    public readonly userId: string,
    public readonly createdAt: Date = new Date(),
  ) {}

  public makeDefault(): Farm {
    return new Farm(
      this.id,
      this.name,
      this.address,
      this.latitude,
      this.longitude,
      this.size,
      this.soilType,
      this.currentCrops,
      this.farmingType,
      this.irrigationType,
      true,
      this.userId,
      this.createdAt,
    );
  }

  public update(
    name?: string, 
    address?: string, 
    latitude?: number, 
    longitude?: number,
    size?: number,
    soilType?: string,
    currentCrops?: string[],
    farmingType?: FarmingType,
    irrigationType?: IrrigationType
  ): Farm {
    return new Farm(
      this.id,
      name ?? this.name,
      address ?? this.address,
      latitude ?? this.latitude,
      longitude ?? this.longitude,
      size ?? this.size,
      soilType ?? this.soilType,
      currentCrops ?? this.currentCrops,
      farmingType ?? this.farmingType,
      irrigationType ?? this.irrigationType,
      this.isDefault,
      this.userId,
      this.createdAt,
    );
  }

  public addCrop(crop: string): Farm {
    const updatedCrops = [...this.currentCrops, crop];
    return this.update(undefined, undefined, undefined, undefined, undefined, undefined, updatedCrops);
  }

  public removeCrop(crop: string): Farm {
    const updatedCrops = this.currentCrops.filter(c => c !== crop);
    return this.update(undefined, undefined, undefined, undefined, undefined, undefined, updatedCrops);
  }
}

export enum UserType {
  FARMER = 'farmer',
  EXPERT = 'expert',
  ADMIN = 'admin',
  DEALER = 'dealer',
}

export enum FarmingType {
  ORGANIC = 'organic',
  CONVENTIONAL = 'conventional',
  MIXED = 'mixed',
  PERMACULTURE = 'permaculture',
}

export enum IrrigationType {
  DRIP = 'drip',
  SPRINKLER = 'sprinkler',
  FLOOD = 'flood',
  RAINFED = 'rainfed',
  MIXED = 'mixed',
}