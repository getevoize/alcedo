// Command alcedo-runner drives a headless browser for Alcedo's fetch runs.
// For now it validates provider definitions; fetching follows.
package main

import (
	"fmt"
	"os"

	"alcedo/provider"
)

func main() {
	if len(os.Args) != 3 || os.Args[1] != "validate" {
		fmt.Fprintln(os.Stderr, "usage: alcedo-runner validate <providers-dir>")
		os.Exit(2)
	}

	catalog, err := provider.LoadDir(os.Args[2])
	if err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
	fmt.Printf("%d providers valid\n", len(catalog.All()))
}
