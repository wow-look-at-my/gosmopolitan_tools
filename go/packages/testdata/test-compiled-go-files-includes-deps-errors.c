
-- go.mod --
module example.com
go 1.18

-- a/a.go --
package a

/*
#cgo CFLAGS: -I/nonexistent
#include <missing.h>
*/
import "C"

func Foo() {}
