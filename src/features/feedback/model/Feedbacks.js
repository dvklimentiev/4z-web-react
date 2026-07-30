import FeedbackJSONDecoder from './coder/FeedbackJSONDecoder'
import FeedbackJSONEncoder from './coder/FeedbackJSONEncoder'
import Feedback from './data/Feedback'

export default class Feedbacks {
  static from(o) {
    return FeedbackJSONDecoder.parse(o)
  }

  static toJSON(o) {
    if (!(o instanceof Feedback)) throw new Error('Illegal argument type')
    return FeedbackJSONEncoder.stringify(o)
  }

  static toObject(o) {
    if (!(o instanceof Feedback)) throw new Error('Illegal argument type')
    return FeedbackJSONEncoder.default(o)
  }
}
