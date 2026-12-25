
// Header comment ignored.

package main

import "strconv"

func _() {
	// An "invalid array index" compiler error signifies that the constant values have changed.
	// Re-run the stringer command to generate them again.
	var x [1]struct{}
	_ = x[barX-1]
}

const _Bar_name = "barX"

var _Bar_index = [...]uint8{0, 4}

func (i Bar) String() string {
	idx := int(i) - 1
	if i < 1 || idx >= len(_Bar_index)-1 {
		return "Bar(" + strconv.FormatInt(int64(i), 10) + ")"
	}
	return _Bar_name[_Bar_index[idx]:_Bar_index[idx+1]]
}