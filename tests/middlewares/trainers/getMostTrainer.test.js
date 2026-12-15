const getMostTrainerMW = require('../../../middlewares/trainers/getMostTrainer');

test('uses empty values when no trainer is found', async () => {
    const aggregate = jest.fn().mockResolvedValue([]);
    const res = { locals: {} };
    const next = jest.fn();

    await getMostTrainerMW({ EdzesModel: { aggregate } })({}, res, next);

    expect(res.locals.trainer).toBe(null);
    expect(res.locals.workoutCount).toBe(0);
    expect(next).toHaveBeenCalled();
});

test('passes aggregation errors to next', async () => {
    const error = new Error('database unavailable');
    const aggregate = jest.fn().mockRejectedValue(error);
    const res = { locals: {} };
    const next = jest.fn();

    await getMostTrainerMW({ EdzesModel: { aggregate } })({}, res, next);

    expect(next).toHaveBeenCalledWith(error);
    expect(res.locals.trainer).toBeUndefined();
    expect(res.locals.workoutCount).toBeUndefined();
});