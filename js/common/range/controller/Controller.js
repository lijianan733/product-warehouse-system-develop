/**
 * @Description:
 * @author nan
 * @date 2024/10/25
 */

Ext.define('CGP.common.range.controller.Controller', {
    /**
     * 构建范围的显示表达式
     * {
     *     "type": "fitValue",
     *     "min": 1,
     *     "leftOpen": true,
     *     "max": 100,
     *     "rightOpen": true
     * }
     */
    buildRangeStr: function (range) {
        var left = '', center = '值', right = '';
        if (!Ext.isEmpty(range.min)) {
            left = range.min;
            if (range.leftOpen == true) {
                left = left + ' < ';
            } else if (range.leftOpen == false) {
                left = left + ' <= ';
            }
        }
        if (!Ext.isEmpty(range.max)) {
            right = range.max;
            if (range.rightOpen == true) {
                right = ' < ' + right;
            } else if (range.rightOpen == false) {
                right = ' <' + right;
            }
        }
        return `${left}${center}${right}`;
    }
})