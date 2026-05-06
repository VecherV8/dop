// index.js

class PostalCodeValidator {
  constructor() {
    this.minLength = null;
    this.maxLength = null;
  }

  setPostalCodeLengthConstraint(min, max) {
    this.minLength = min;
    this.maxLength = max !== undefined ? max : null;
    return this;
  }

  isValid(value) {
    if (typeof value !== 'string') return false;
    if (!value.startsWith('ZIP_')) return false;
    const suffix = value.slice(4);
    if (this.minLength !== null) {
      if (suffix.length < this.minLength) return false;
      if (this.maxLength !== null && suffix.length > this.maxLength) return false;
    }
    return true;
  }
}

class IpAddressValidator {
  constructor() {
    this.minLength = null;
    this.maxLength = null;
  }

  setIpAddressLengthConstraint(min, max) {
    this.minLength = min;
    this.maxLength = max !== undefined ? max : null;
    return this;
  }

  // Алиас для совместимости с примером в 5 задаче
  setIpAddressRangeConstraint(min, max) {
    return this.setIpAddressLengthConstraint(min, max);
  }

  isValid(value) {
    if (typeof value !== 'string') return false;
    if (!value.startsWith('27')) return false;
    const suffix = value.slice(2);
    if (this.minLength !== null) {
      if (suffix.length < this.minLength) return false;
      if (this.maxLength !== null && suffix.length > this.maxLength) return false;
    }
    return true;
  }
}

class UserValidator {
  constructor() {
    this.rules = null;
  }

  shape(rules) {
    this.rules = rules;
    return this;
  }

  isValid(obj) {
    if (this.rules === null) return true;
    if (typeof obj !== 'object' || obj === null) return false;
    for (const key in this.rules) {
      if (!Object.prototype.hasOwnProperty.call(this.rules, key)) continue;
      const validator = this.rules[key];
      if (!obj.hasOwnProperty(key)) return false;
      if (!validator || typeof validator.isValid !== 'function') return false;
      if (!validator.isValid(obj[key])) return false;
    }
    return true;
  }
}

class Validator {
  postalCode() {
    return new PostalCodeValidator();
  }

  ipAddress() {
    return new IpAddressValidator();
  }

  user() {
    return new UserValidator();
  }
}

export default Validator;
