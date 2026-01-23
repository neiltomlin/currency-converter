export const mockFetch = (data: unknown) => {
  return jest.fn().mockImplementation(() =>
    Promise.resolve({
      ok: true,
      json: () => data,
    })
  );
};

export const mockFetchLoading = () => {
  return jest.fn().mockImplementation(() => new Promise(() => {}));
};

export const mockFetchFailure = () => {
  return jest.fn().mockImplementation(() =>
    Promise.resolve({
      ok: false,
      status: 500,
      json: () => Promise.resolve({ message: "Internal Server Error" }),
    })
  );
};
