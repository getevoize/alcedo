// Command alcedo-runner drives a headless browser for Alcedo's fetch runs.
// For now it validates provider definitions; fetching follows.
package main

import (
	"errors"
	"fmt"
	"os"
	"path/filepath"

	"alcedo/provider"
)

func main() {
	if len(os.Args) != 3 || os.Args[1] != "validate" {
		fmt.Fprintln(os.Stderr, "usage: alcedo-runner validate <providers-dir>")
		os.Exit(2)
	}
	if err := validate(os.Args[2]); err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
}

func validate(dir string) error {
	files, err := filepath.Glob(filepath.Join(dir, "*", "provider.yaml"))
	if err != nil {
		return err
	}

	var errs []error
	for _, file := range files {
		data, err := os.ReadFile(file)
		if err == nil {
			_, err = provider.Parse(data)
		}
		if err != nil {
			errs = append(errs, fmt.Errorf("%s:\n%w", file, err))
		}
	}
	if err := errors.Join(errs...); err != nil {
		return err
	}

	fmt.Printf("%d providers valid\n", len(files))
	return nil
}
