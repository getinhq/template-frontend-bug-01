const { filterActiveUsers } = require('./index');

describe('filterActiveUsers', () => {
  it('should return only active users', () => {
    const users = [
      { id: 1, name: 'Alice', isActive: true },
      { id: 2, name: 'Bob', isActive: false },
      { id: 3, name: 'Charlie', isActive: true }
    ];

    const result = filterActiveUsers(users);

    expect(result.length).toBe(2);
    expect(result[0].name).toBe('Alice');
    expect(result[1].name).toBe('Charlie');

    console.log(result);

    // Ensure it didn't mutate the original Bob object
    expect(users[1].isActive).toBe(false);
  });
});
