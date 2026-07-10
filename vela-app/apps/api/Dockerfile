FROM golang:1.22-bookworm AS build
WORKDIR /src
COPY go.mod ./
COPY main.go ./
RUN CGO_ENABLED=0 go build -o /vela-api .

FROM alpine:3.20
RUN apk add --no-cache ca-certificates wget
COPY --from=build /vela-api /vela-api
RUN adduser -D -u 65532 nonroot
USER nonroot
EXPOSE 3000
ENV HOST=0.0.0.0
ENV PORT=3000
ENTRYPOINT ["/vela-api"]
