import catchAsync from '../utils/catchAsync.js';
import ApiError from '../utils/ApiError.js';
import redisClient from '../config/redis.js';

export const deleteOne = Model => catchAsync(async (req, res, next) => {
  const doc = await Model.findByIdAndDelete(req.params.id);
  if (!doc) return next(new ApiError(404, 'No document found with that ID'));

  // Invalid cache logic would go here
  res.status(204).json({ success: true, data: null });
});

export const updateOne = Model => catchAsync(async (req, res, next) => {
  const doc = await Model.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });
  if (!doc) return next(new ApiError(404, 'No document found with that ID'));

  res.status(200).json({ success: true, data: doc });
});

export const createOne = Model => catchAsync(async (req, res, next) => {
  const doc = await Model.create(req.body);
  res.status(201).json({ success: true, data: doc });
});

export const getOne = (Model, popOptions) => catchAsync(async (req, res, next) => {
  let query = Model.findById(req.params.id);
  if (popOptions) query = query.populate(popOptions);

  const doc = await query;
  if (!doc) return next(new ApiError(404, 'No document found with that ID'));
  res.status(200).json({ success: true, data: doc });
});

export const getAll = Model => catchAsync(async (req, res, next) => {
  // Parsing Pagination and Filters
  const page = parseInt(req.query.page, 10) || 1;
  const limit = parseInt(req.query.limit, 10) || 10;
  const skip = (page - 1) * limit;

  // Basic Filter
  const queryObj = { ...req.query };
  const excludedFields = ['page', 'sort', 'limit', 'fields'];
  excludedFields.forEach(el => delete queryObj[el]);

  // Caching mechanism
  const cacheKey = `${Model.collection.collectionName}_page_${page}_limit_${limit}`;
  let cachedData = null;
  if (redisClient.isReady) {
    try {
      cachedData = await redisClient.get(cacheKey);
    } catch (err) {
      console.warn('Redis GET error:', err.message);
    }
  }

  if (cachedData) {
    return res.status(200).json(JSON.parse(cachedData));
  }

  // Find and Pagination
  const query = Model.find(queryObj).skip(skip).limit(limit);

  // Sorting
  if (req.query.sort) {
    const sortBy = req.query.sort.split(',').join(' ');
    query.sort(sortBy);
  } else {
    query.sort('-createdAt');
  }

  const docs = await query;
  const total = await Model.countDocuments(queryObj);

  const response = {
    success: true,
    count: docs.length,
    total,
    page,
    totalPages: Math.ceil(total / limit),
    data: docs
  };

  // Cache for 5 mins if Redis is connected
  if (redisClient.isReady) {
    try {
      await redisClient.setEx(cacheKey, 300, JSON.stringify(response));
    } catch (err) {
      console.warn('Redis SET error:', err.message);
    }
  }

  res.status(200).json(response);
});
