import {
    Body,
    Controller,
    Delete,
    Get,
    Param,
    Patch,
    Post,
    Query,
    Request,
    UseGuards,
} from '@nestjs/common';
import {
    ApiBearerAuth,
    ApiOperation,
    ApiQuery,
    ApiResponse,
    ApiTags,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';

// Embedded seed data for quick testing
const mockCategories = [
  { id: '1', name: 'Seeds', icon: 'leaf-outline', color: '#22C55E' },
  { id: '2', name: 'Fertilizers', icon: 'flask-outline', color: '#92400E' },
  { id: '3', name: 'Pesticides', icon: 'bug-outline', color: '#EF4444' },
  { id: '4', name: 'Equipment', icon: 'build-outline', color: '#64748B' },
  { id: '5', name: 'Irrigation', icon: 'water-outline', color: '#0EA5E9' },
];

const mockBrands = [
  { id: '1', name: 'AgriGrow', rating: 4.8 },
  { id: '2', name: 'BioFert', rating: 4.6 },
  { id: '3', name: 'CropGuard', rating: 4.4 },
  { id: '4', name: 'FarmTech', rating: 4.7 },
  { id: '5', name: 'GreenLeaf', rating: 4.9 },
];

const mockProducts = [
  {
    id: '1', name: 'Premium Wheat Seeds - PBW 725', price: 120.00, originalPrice: 140.00,
    rating: 4.8, reviews: 89, category: 'Seeds', brandName: 'AgriGrow', isOrganic: false,
    isFeatured: true, isPopular: true, season: 'Rabi', unit: 'per kg',
    description: 'High-yield drought resistant wheat variety with excellent grain quality.'
  },
  {
    id: '2', name: 'NPK Fertilizer 16-16-16', price: 850.00, originalPrice: 950.00,
    rating: 4.6, reviews: 234, category: 'Fertilizers', brandName: 'BioFert', isOrganic: false,
    isFeatured: true, isPopular: true, season: 'All Seasons', unit: 'per 50kg bag',
    description: 'Balanced nutrition fertilizer with equal proportions of N-P-K.'
  },
  {
    id: '3', name: 'Bio-Pesticide Neem Based', price: 320.00, originalPrice: null,
    rating: 4.8, reviews: 167, category: 'Pesticides', brandName: 'GreenLeaf', isOrganic: true,
    isFeatured: true, isPopular: false, season: 'All Seasons', unit: 'per litre',
    description: 'Organic neem-based pesticide safe for beneficial insects.'
  },
  {
    id: '4', name: 'Solar Water Pump 1HP', price: 45000.00, originalPrice: 50000.00,
    rating: 4.7, reviews: 43, category: 'Equipment', brandName: 'FarmTech', isOrganic: false,
    isFeatured: true, isPopular: false, season: 'All Seasons', unit: 'per unit',
    description: 'Efficient solar-powered water pump for irrigation.'
  },
];

@ApiTags('agricultural-products')
@Controller('api/v1/products')
export class AgriculturalProductController {
  constructor() {} // Service would be injected here

  @Get()
  @ApiOperation({ summary: 'Search agricultural products' })
  @ApiResponse({ status: 200, description: 'Products retrieved successfully' })
  @ApiQuery({ name: 'search', required: false, description: 'Search term' })
  @ApiQuery({ name: 'category', required: false, description: 'Product category' })
  @ApiQuery({ name: 'brand', required: false, description: 'Brand filter' })
  @ApiQuery({ name: 'organic', required: false, description: 'Organic products only' })
  @ApiQuery({ name: 'season', required: false, description: 'Season filter' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  async searchProducts(
    @Query('search') search?: string,
    @Query('category') category?: string,
    @Query('brand') brand?: string,
    @Query('organic') organic?: boolean,
    @Query('season') season?: string,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 20,
  ) {
    // Using local mock data
    
    let filteredProducts = [...mockProducts];
    
    // Apply filters
    if (search) {
      filteredProducts = filteredProducts.filter(p => 
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.description.toLowerCase().includes(search.toLowerCase())
      );
    }
    
    if (category) {
      filteredProducts = filteredProducts.filter(p => p.category === category);
    }
    
    if (brand) {
      filteredProducts = filteredProducts.filter(p => p.brandName === brand);
    }
    
    if (organic !== undefined) {
      filteredProducts = filteredProducts.filter(p => p.isOrganic === organic);
    }
    
    if (season) {
      filteredProducts = filteredProducts.filter(p => p.season === season || p.season === 'All Seasons');
    }
    
    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);
    
    return {
      success: true,
      data: {
        items: paginatedProducts,
        total: filteredProducts.length,
        page,
        limit,
        totalPages: Math.ceil(filteredProducts.length / limit)
      },
      message: 'Products retrieved successfully',
    };
  }

  @Get('categories')
  @ApiOperation({ summary: 'Get all product categories' })
  @ApiResponse({ status: 200, description: 'Categories retrieved successfully' })
  async getCategories() {
    return {
      success: true,
      data: mockCategories,
      message: 'Categories retrieved successfully',
    };
  }

  @Get('brands')
  @ApiOperation({ summary: 'Get all brands' })
  @ApiResponse({ status: 200, description: 'Brands retrieved successfully' })
  async getBrands() {
    return {
      success: true,
      data: mockBrands,
      message: 'Brands retrieved successfully',
    };
  }

  @Get('featured')
  @ApiOperation({ summary: 'Get featured products' })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiResponse({ status: 200, description: 'Featured products retrieved successfully' })
  async getFeaturedProducts(@Query('limit') limit: number = 6) {
    const featuredProducts = mockProducts.filter(p => p.isFeatured).slice(0, limit);
    
    return {
      success: true,
      data: featuredProducts,
      message: 'Featured products retrieved successfully',
    };
  }

  @Get('popular')
  @ApiOperation({ summary: 'Get popular products' })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiResponse({ status: 200, description: 'Popular products retrieved successfully' })
  async getPopularProducts(@Query('limit') limit: number = 6) {
    const popularProducts = mockProducts.filter(p => p.isPopular).slice(0, limit);
    
    return {
      success: true,
      data: popularProducts,
      message: 'Popular products retrieved successfully',
    };
  }

  @Get('category/:category')
  @ApiOperation({ summary: 'Get products by category' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiResponse({ status: 200, description: 'Category products retrieved successfully' })
  async getProductsByCategory(
    @Param('category') category: string,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    const categoryProducts = mockProducts.filter(p => p.category === category);
    
    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedProducts = categoryProducts.slice(startIndex, endIndex);
    
    return {
      success: true,
      data: {
        items: paginatedProducts,
        total: categoryProducts.length,
        page,
        limit,
        totalPages: Math.ceil(categoryProducts.length / limit)
      },
      message: 'Category products retrieved successfully',
    };
  }

  @Get('brand/:brand')
  @ApiOperation({ summary: 'Get products by brand' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiResponse({ status: 200, description: 'Brand products retrieved successfully' })
  async getProductsByBrand(
    @Param('brand') brand: string,
    @Query('page') page: number = 1,
    @Query('limit') limit: number = 10,
  ) {
    const brandProducts = mockProducts.filter(p => p.brandName === brand);
    
    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedProducts = brandProducts.slice(startIndex, endIndex);
    
    return {
      success: true,
      data: {
        items: paginatedProducts,
        total: brandProducts.length,
        page,
        limit,
        totalPages: Math.ceil(brandProducts.length / limit)
      },
      message: 'Brand products retrieved successfully',
    };
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get product by ID' })
  @ApiResponse({ status: 200, description: 'Product found' })
  @ApiResponse({ status: 404, description: 'Product not found' })
  async findOne(@Param('id') id: string) {
    const product = mockProducts.find(p => p.id === id);
    
    if (!product) {
      return {
        success: false,
        message: 'Product not found',
      };
    }
    
    return {
      success: true,
      data: product,
      message: 'Product retrieved successfully',
    };
  }

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new product (admin/dealer only)' })
  @ApiResponse({ status: 201, description: 'Product created successfully' })
  @ApiResponse({ status: 400, description: 'Bad request' })
  async create(@Body() createProductDto: any, @Request() req) {
    // Mock response - would integrate with actual service
    return {
      success: true,
      data: { id: 'new-product-id', ...createProductDto },
      message: 'Product created successfully',
    };
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update product' })
  @ApiResponse({ status: 200, description: 'Product updated successfully' })
  @ApiResponse({ status: 404, description: 'Product not found' })
  async update(@Param('id') id: string, @Body() updateProductDto: any) {
    // Mock response - would integrate with actual service
    return {
      success: true,
      data: { id, ...updateProductDto },
      message: 'Product updated successfully',
    };
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete product' })
  @ApiResponse({ status: 200, description: 'Product deleted successfully' })
  @ApiResponse({ status: 404, description: 'Product not found' })
  async remove(@Param('id') id: string) {
    // Mock response - would integrate with actual service
    return {
      success: true,
      message: 'Product deleted successfully',
    };
  }
}