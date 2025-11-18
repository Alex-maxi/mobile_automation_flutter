const assert = require('assert');

class Assertion {
  /**
   * Assert value is truthy
   */
  static ok(value, message) {
    try {
      assert.ok(value, message);
    } catch (error) {
      throw new Error(`[Assertion FAILED] ${message || error.message}`);
    }
  }

  /**
   * Assert value is falsy
   */
  static notOk(value, message) {
    try {
      assert.ok(!value, message);
    } catch (error) {
      throw new Error(`[Assertion FAILED] ${message || error.message}`);
    }
  }

  /**
   * Assert equal (==)
   */
  static equal(actual, expected, message) {
    try {
      assert.equal(actual, expected, message);
    } catch (error) {
      throw new Error(`[Assertion FAILED] Expected ${expected}, got ${actual}. ${message || ''}`);
    }
  }

  /**
   * Assert not equal (!=)
   */
  static notEqual(actual, expected, message) {
    try {
      assert.notEqual(actual, expected, message);
    } catch (error) {
      throw new Error(`[Assertion FAILED] Value should not be ${expected}. ${message || ''}`);
    }
  }

  /**
   * Assert strict equal (===)
   */
  static strictEqual(actual, expected, message) {
    try {
      assert.strictEqual(actual, expected, message);
    } catch (error) {
      throw new Error(`[Assertion FAILED] Expected ${expected}, got ${actual}. ${message || ''}`);
    }
  }

  /**
   * Assert not strict equal (!==)
   */
  static notStrictEqual(actual, expected, message) {
    try {
      assert.notStrictEqual(actual, expected, message);
    } catch (error) {
      throw new Error(`[Assertion FAILED] Value should not be ${expected}. ${message || ''}`);
    }
  }

  /**
   * Assert deep equal
   */
  static deepEqual(actual, expected, message) {
    try {
      assert.deepEqual(actual, expected, message);
    } catch (error) {
      throw new Error(`[Assertion FAILED] Objects are not deeply equal. ${message || ''}`);
    }
  }

  /**
   * Assert not deep equal
   */
  static notDeepEqual(actual, expected, message) {
    try {
      assert.notDeepEqual(actual, expected, message);
    } catch (error) {
      throw new Error(`[Assertion FAILED] Objects are deeply equal. ${message || ''}`);
    }
  }

  /**
   * Assert that function throws
   */
  static throws(fn, error, message) {
    try {
      assert.throws(fn, error, message);
    } catch (err) {
      throw new Error(`[Assertion FAILED] Expected function to throw. ${message || ''}`);
    }
  }

  /**
   * Assert that function does not throw
   */
  static doesNotThrow(fn, message) {
    try {
      assert.doesNotThrow(fn, message);
    } catch (error) {
      throw new Error(`[Assertion FAILED] Function threw unexpectedly. ${message || ''}`);
    }
  }

  /**
   * Assert instance of constructor
   */
  static instanceOf(object, constructor, message) {
    try {
      assert.ok(object instanceof constructor, message);
    } catch (error) {
      throw new Error(`[Assertion FAILED] Object is not instance of ${constructor.name}. ${message || ''}`);
    }
  }

  /**
   * Assert string includes substring
   */
  static includes(value, substring, message) {
    try {
      assert.ok(value.includes(substring), message);
    } catch (error) {
      throw new Error(`[Assertion FAILED] Expected "${value}" to include "${substring}". ${message || ''}`);
    }
  }

  /**
   * Assert string does not include substring
   */
  static notIncludes(value, substring, message) {
    try {
      assert.ok(!value.includes(substring), message);
    } catch (error) {
      throw new Error(`[Assertion FAILED] Expected "${value}" not to include "${substring}". ${message || ''}`);
    }
  }

  /**
   * Assert array includes element
   */
  static arrayIncludes(array, element, message) {
    try {
      assert.ok(Array.isArray(array), 'First argument must be an array');
      assert.ok(array.includes(element), message || `Array does not include ${element}`);
    } catch (error) {
      throw new Error(`[Assertion FAILED] ${message || error.message}`);
    }
  }

  /**
   * Assert array does not include element
   */
  static arrayNotIncludes(array, element, message) {
    try {
      assert.ok(Array.isArray(array), 'First argument must be an array');
      assert.ok(!array.includes(element), message || `Array includes ${element}`);
    } catch (error) {
      throw new Error(`[Assertion FAILED] ${message || error.message}`);
    }
  }

  /**
   * Assert length equals
   */
  static lengthEquals(value, length, message) {
    try {
      assert.strictEqual(value.length, length, message);
    } catch (error) {
      throw new Error(`[Assertion FAILED] Expected length ${length}, got ${value.length}. ${message || ''}`);
    }
  }

  /**
   * Assert value is greater than expected
   */
  static isGreater(value, expected, message) {
    try {
      assert.ok(value > expected, message || `Expected ${value} to be greater than ${expected}`);
    } catch (error) {
      throw new Error(`[Assertion FAILED] ${message || error.message}`);
    }
  }

  /**
   * Assert value is less than expected
   */
  static isLess(value, expected, message) {
    try {
      assert.ok(value < expected, message || `Expected ${value} to be less than ${expected}`);
    } catch (error) {
      throw new Error(`[Assertion FAILED] ${message || error.message}`);
    }
  }

  /**
   * Assert value is null
   */
  static isNull(value, message) {
    try {
      assert.strictEqual(value, null, message);
    } catch (error) {
      throw new Error(`[Assertion FAILED] Expected null, got ${value}. ${message || ''}`);
    }
  }

  /**
   * Assert value is not null
   */
  static isNotNull(value, message) {
    try {
      assert.notStrictEqual(value, null, message);
    } catch (error) {
      throw new Error(`[Assertion FAILED] Expected not null, got ${value}. ${message || ''}`);
    }
  }

  /**
   * Assert value is undefined
   */
  static isUndefined(value, message) {
    try {
      assert.strictEqual(value, undefined, message);
    } catch (error) {
      throw new Error(`[Assertion FAILED] Expected undefined, got ${value}. ${message || ''}`);
    }
  }

  /**
   * Assert value is defined (not undefined)
   */
  static isDefined(value, message) {
    try {
      assert.notStrictEqual(value, undefined, message);
    } catch (error) {
      throw new Error(`[Assertion FAILED] Expected defined value, got undefined. ${message || ''}`);
    }
  }

  /**
   * Fail with message
   */
  static fail(message) {
    throw new Error(`[Assertion FAILED] ${message || 'Assertion failed'}`);
  }
}

module.exports = Assertion;
