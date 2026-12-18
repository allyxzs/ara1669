.PHONY: build test demo grafico serve assets check clean
build:
	./bin/ara1669 --version
test:
	node --test tests/*.test.ts
demo:
	./bin/ara1669 demo
grafico:
	./bin/ara1669 grafico assets/grafico.svg
serve:
	./bin/ara1669 serve
assets:
	python3 tools/make_assets.py
check: test
	./bin/ara1669 grafico .grafico-check.svg
	diff assets/grafico.svg .grafico-check.svg
	rm -f .grafico-check.svg
	./bin/ara1669 demo > /dev/null
	./bin/ara1669 analyze exemplo/items.json > /dev/null
clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
