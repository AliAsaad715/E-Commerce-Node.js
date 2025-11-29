const slugify = require('slugify');
const asyncHandler = require('express-async-handler');
const ApiError = require('../utils/ApiError');
const ApiFeatures = require('../utils/apiFeatures');

exports.deleteOne = (Model) =>
    asyncHandler(async (req, res, next) => {
        if (Model.modelName === 'User') {
            const user = await Model.findByIdAndUpdate(
                req.params.id,
                { active: false },
            );
            if (!user) {
                return next(new ApiError('User not found!', 404))
            }
        } else {
            const document = await Model.findByIdAndDelete(req.params.id);
            if (!document) {
                return next(new ApiError(`${Model.modelName} not found!`, 404));
            }
        }
        res.status(204).send();
    });

exports.updateOne = (Model) =>
    asyncHandler(async (req, res, next) => {
        if (req.body.title) {
            req.body.slug = slugify(req.body.title);
        } else if (req.body.name) {
            req.body.slug = slugify(req.body.name);
        }
        const document = await Model.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!document) {
            return next(new ApiError(`${Model.modelName} not found!`, 404));
        }
        res.status(200).json(document);
    });

exports.createOne = (Model) =>
    asyncHandler(async (req, res) => {
        if (req.body.name) {
            req.body.slug = slugify(req.body.name);
        } else if (req.body.title) {
            req.body.slug = slugify(req.body.title);
        }
        const document = await Model.create(req.body);
        res.status(201).json(document);
    });

exports.getOne = (Model) =>
    asyncHandler(async (req, res, next) => {
        const document = await Model.findById(req.params.id);
        if (!document) {
            return next(new ApiError(`${Model.modelName} not found!`, 404));
        }
        res.status(200).json(document);
    });

exports.getAll = (Model) =>
    asyncHandler(async (req, res) => {
        let filter = {};
        if (req.filterObject) {
            filter = req.filterObject;
        }
        const countDocuments = await Model.countDocuments();
        const apiFeatures = new ApiFeatures(Model.find(filter), req.query)
            .filter()
            .paginate(countDocuments)
            .sort()
            .limitFields()
            .search(Model.modelName);
        // Execute query
        const { mongooseQuery, paginateResult } = apiFeatures;
        const documents = await mongooseQuery;
        res.status(200).json({ results: documents.length, paginateResult, data: documents });
    });