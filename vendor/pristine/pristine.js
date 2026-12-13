(function (global, factory) {
  typeof exports === 'object' && typeof module !== 'undefined' ? module.exports = factory() :
  typeof define === 'function' && define.amd ? define(factory) :
  (global = typeof globalThis !== 'undefined' ? globalThis : global || self, global.Pristine = factory());
})(this, (function () { 'use strict';

  function _typeof(obj) {
    "@babel/helpers - typeof";
    return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (obj) {
      return typeof obj;
    } : function (obj) {
      return obj && "function" == typeof Symbol && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj;
    }, _typeof(obj);
  }

  function _classCallCheck(instance, Constructor) {
    if (!(instance instanceof Constructor)) {
      throw new TypeError("Cannot call a class as a function");
    }
  }

  function _defineProperties(target, props) {
    for (var i = 0; i < props.length; i++) {
      var descriptor = props[i];
      descriptor.enumerable = descriptor.enumerable || false;
      descriptor.configurable = true;
      if ("value" in descriptor) descriptor.writable = true;
      Object.defineProperty(target, descriptor.key, descriptor);
    }
  }

  function _createClass(Constructor, protoProps, staticProps) {
    if (protoProps) _defineProperties(Constructor.prototype, protoProps);
    if (staticProps) _defineProperties(Constructor, staticProps);
    Object.defineProperty(Constructor, "prototype", {
      writable: false
    });
    return Constructor;
  }

  var Pristine = function () {
    function Pristine(form) {
      var _this = this;

      _classCallCheck(this, Pristine);

      this.form = form;
      this.errors = {};
      this.fields = [];
      this.groups = [];
      this.live = true;
      this.init();

      this.form.addEventListener('submit', function (e) {
        if (_this.validate() === false) {
          e.preventDefault();
          e.stopPropagation();
          var firstError = _this.form.querySelector('.has-danger');
          if (firstError) {
            firstError.scrollIntoView({
              behavior: 'smooth',
              block: 'center'
            });
          }
        }
      });
    }

    _createClass(Pristine, [{
      key: "init",
      value: function init() {
        var _this2 = this;
        this.form.querySelectorAll('input, textarea, select').forEach(function (field) {
          _this2.fields.push(field);
          if (!field.dataset.pristineInput) {
            field.dataset.pristineInput = 'true';
            field.addEventListener('input', function (e) {
              _this2.validateField(field, e);
            });
            field.addEventListener('blur', function (e) {
              _this2.validateField(field, e);
            });
          }
        });
      }
    }, {
      key: "addValidator",
      value: function addValidator(field, validator, message) {
        if (!field.pristineValidators) {
          field.pristineValidators = [];
        }
        field.pristineValidators.push({
          validator: validator,
          message: message
        });
        this.validateField(field);
      }
    }, {
      key: "addGroup",
      value: function addGroup(name, fields, options) {}
    }, {
      key: "getErrors",
      value: function getErrors(field) {
        return this.errors[field.name] || [];
      }
    }, {
      key: "validateField",
      value: function validateField(field, e) {
        var errors = [];
        var value = field.value;

        if (field.pristineValidators) {
          field.pristineValidators.forEach(function (validator) {
            if (!validator.validator(value)) {
              errors.push(validator.message);
            }
          });
        }

        if (field.required && !value) {
          errors.push(field.dataset.pristineRequiredMessage || 'This field is required');
        }

        if (field.type === 'email' && value) {
          var re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
          if (!re.test(String(value).toLowerCase())) {
            errors.push(field.dataset.pristineEmailMessage || 'Invalid email');
          }
        }

        this.errors[field.name] = errors;
        this.updateDOM(field);

        var isValid = this.isValid();
        if (e && this.live) {
          this.updateSubmitButton();
        }
        return isValid;
      }
    }, {
      key: "updateDOM",
      value: function updateDOM(field) {
        var parent = field.parentNode;
        var errorEl = parent.querySelector('.pristine-error');
        var errors = this.errors[field.name];

        if (errors && errors.length > 0) {
          parent.classList.add('has-danger');
          if (!errorEl) {
            errorEl = document.createElement('div');
            errorEl.className = 'pristine-error';
            errorEl.style.color = 'red';
            errorEl.style.fontSize = '12px';
            parent.appendChild(errorEl);
          }
          errorEl.textContent = errors[0];
        } else {
          parent.classList.remove('has-danger');
          if (errorEl) {
            parent.removeChild(errorEl);
          }
        }
      }
    }, {
      key: "updateSubmitButton",
      value: function updateSubmitButton() {
        var submitBtn = this.form.querySelector('[type="submit"]');
        if (submitBtn) {
          submitBtn.disabled = !this.isValid();
        }
      }
    }, {
      key: "validate",
      value: function validate() {
        var _this3 = this;
        this.fields.forEach(function (field) {
          _this3.validateField(field);
        });
        return this.isValid();
      }
    }, {
      key: "isValid",
      value: function isValid() {
        for (var field in this.errors) {
          if (this.errors[field].length > 0) {
            return false;
          }
        }
        return true;
      }
    }, {
      key: "reset",
      value: function reset() {
        this.errors = {};
        var _this4 = this;
        this.fields.forEach(function (field) {
          _this4.updateDOM(field);
        });
      }
    }]);

    return Pristine;
  }();

  return Pristine;
}));
