/**
 * SharpApiJob DTO
 */
class SharpApiJob {
  constructor(id, type, status, result) {
    this.id = id;
    this.type = type;
    this.status = status;
    this.result = result;
  }

  toJSON() {
    return {
      id: this.id,
      type: this.type,
      status: this.status,
      result: this.result,
    };
  }

  /**
   * Returns SharpAPI job ID (UUID format)
   */
  getId() {
    return this.id;
  }

  /**
   * Returns the job type string
   */
  getType() {
    return this.type;
  }

  /**
   * Returns one of the job statuses available in SharpApiJobStatusEnum
   */
  getStatus() {
    return this.status;
  }

  /**
   * Returns job result as a prettified JSON string
   */
  getResultJson() {
    const result = this.getResultObject();
    return result ? JSON.stringify(result, null, 2) : null;
  }

  /**
   * Returns job result contents as JavaScript object.
   * The API sends the result as a JSON string on the default status URL; it is decoded here.
   */
  getResultObject() {
    return typeof this.result === 'string' ? JSON.parse(this.result) : this.result;
  }
}

module.exports = { SharpApiJob };