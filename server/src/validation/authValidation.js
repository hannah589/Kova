const Joi = require("joi");

const registerSchema = Joi.object({
  firstName: Joi.string().trim().min(3).max(30).required(),
  lastName: Joi.string().trim().min(3).max(30).required(),
  email: Joi.string().trim().email({ minDomainSegments: 2}).required(),
  // 2 domain segments e.g. @gmail.com
  password: Joi.string().min(8).max(64).pattern(/^[a-zA-Z0-9!@#$%^&*]+$/).required(),     
});

const loginSchema = Joi.object({
  email: Joi.string().trim().email({ minDomainSegments: 2 }).required(),
  password: Joi.string().required()
});

module.exports = { registerSchema, loginSchema };

/*
.alphanum() – letters and numbers only.
.numeric() – numbers only.
.min(3) – minimum 3 characters.
.max(20) – maximum 20 characters.
.pattern(/regex/) – match custom regex pattern.
.trim() – Remove surrounding whitespace
.required()	- Field must exist
.optional()	- Field can be omitted
.default(value)	- Provide default value
.failover(value) - Use fallback if validation fails
.date() - must be a valid date
*/
