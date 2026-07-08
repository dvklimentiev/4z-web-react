import FeedbackJSONDecoder from "./coder/FeedbackJSONDecoder"
import FeedbacksJSONEncoder from "./coder/FeedbackJSONEncoder"
import Feedback from './data/Feedback'

export default class Feedbacks {
  static from(o) {
    return FeedbackJSONDecoder.parse(o)
  }
  static toJSON(o) {
    if (!(o instanceof Feedbacks)) throw new Error('Illigal argument type') 
    return FeedbacksJSONEncoder.stringify(o)
  }
  static toObject(o) {
    if (!(o instanceof Malfunction)) throw new Error('Illigal argument type') 
    return FeedbackJSONDecoder.default(o)
  }
}
