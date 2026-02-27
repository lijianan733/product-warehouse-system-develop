/**
 * Created by nan on 2023/2/28
 * 改变原有拖动触发的源头,现在指定行号列来拖拽
 *     viewConfig: {
 *                             enableRowNumberLineMove: true,
 *                             enableTextSelection: true,
 *                             plugins: {
 *                                 ptype: 'gridviewdragdrop',
 *                                 dragText: 'Drag and drop to reorganize',
 *                             }
 *                         },
 *
 */
Ext.define('Ext.ux.override.DragZone', {
    override: 'Ext.view.DragZone',
    enableRowNumberLineMove: false,//仅使用行号来移动行
    getDragData: function (e) {
        var view = this.view,
            item = e.getTarget(view.getItemSelector()),
            target = e.getTarget();

        //只允许事件源为行号的元素触发
        if (view.enableRowNumberLineMove) {//启用行号来进行拖拽调整
            if (target && target.className.indexOf('x-grid-cell-inner-row-numberer') == -1) {
                return false;
            }
        }
        if (item) {
            return {
                copy: view.copy || (view.allowCopy && e.ctrlKey),
                event: e,
                view: view,
                ddel: this.ddel,
                item: item,
                records: view.getSelectionModel().getSelection(),
                fromPosition: Ext.fly(item).getXY()
            };
        }
    }
});