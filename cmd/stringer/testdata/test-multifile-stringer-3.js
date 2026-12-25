
// Header comment ignored.

package main_test

import "strconv"

func _() {
	// An "invalid array index" compiler error signifies that the constant values have changed.
	// Re-run the stringer command to generate them again.
	var x [1]struct{}
	_ = x[bazX-1]
}

const _Baz_name = "bazX"

var _Baz_index = [...]uint8{0, 4}

func (i Baz) String() string {
	idx := int(i) - 1
	if i < 1 || idx >= len(_Baz_index)-1 {
		return "Baz(" + strconv.FormatInt(int64(i), 10) + ")"
	}
	return _Baz_name[_Baz_index[idx]:_Baz_index[idx+1]]
}