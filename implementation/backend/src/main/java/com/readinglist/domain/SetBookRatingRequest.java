package com.readinglist.domain;

import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.databind.DeserializationContext;
import com.fasterxml.jackson.databind.JsonDeserializer;
import com.fasterxml.jackson.databind.JsonMappingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;

import java.io.IOException;

@JsonDeserialize(using = SetBookRatingRequest.Deserializer.class)
public record SetBookRatingRequest(Integer rating) {
    public static final class Deserializer extends JsonDeserializer<SetBookRatingRequest> {
        @Override
        public SetBookRatingRequest deserialize(JsonParser parser, DeserializationContext context)
                throws IOException {
            JsonNode body = parser.getCodec().readTree(parser);
            JsonNode value = body == null ? null : body.get("rating");
            if (value == null) {
                throw JsonMappingException.from(parser, "rating is required");
            }
            if (value.isNull()) {
                return new SetBookRatingRequest(null);
            }
            if (!value.isIntegralNumber() || !value.canConvertToInt()) {
                throw JsonMappingException.from(parser, "rating must be an integer or null");
            }
            return new SetBookRatingRequest(value.intValue());
        }
    }
}
