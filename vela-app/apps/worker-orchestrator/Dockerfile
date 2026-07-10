FROM golang:1.22-bookworm AS build
WORKDIR /src
COPY go.mod ./
COPY main.go ./
RUN CGO_ENABLED=0 go build -o /vela-orchestrator .

FROM gcr.io/distroless/static-debian12:nonroot
COPY --from=build /vela-orchestrator /vela-orchestrator
USER nonroot:nonroot
ENTRYPOINT ["/vela-orchestrator"]
