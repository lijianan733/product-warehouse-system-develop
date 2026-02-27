/**
 * Created by nan on 2018/3/28.
 * 添加maxLineCount--指定最大行数，且超出指定行数通过showContext()配置自定义展示数据形式
 * 页面的store已经作为一个全局变量--window.store,
 * valueField配置指定当数组中的数据是对象类型时，指定对象中的一个字段为展示数据
 */
Ext.define('Ext.ux.grid.column.UxArrayColumn', {
    extend: 'Ext.grid.column.Column',
    alias: 'widget.uxarraycolumn',
    maxLineCount: null,//控制显示多少行,数值
    renderer: false,
    deleteren: false,
    delimiter: ',',
    valueField: false,
    lineNumber: 1,
    initComponent: function () {
        var me = this,
            renderer,
            listeners;
        window.store = this.isContained.grid.store;//获取到grid的store
        window.showContext = me.showContext;//把该方法变成全局方法,这么秀
        if (!Ext.isEmpty(me.maxLineCount) && !isNaN(me.maxLineCount)) {//不为空，且不为非数值
            if (me.maxLineCount >= 1) {
                me.maxLineCount = Math.floor(me.maxLineCount);//向下取整
            } else {
                me.maxLineCount = null;
            }
        }
        if (me.header != null) {
            me.text = me.header;
            me.header = null;
        }

        if (!me.triStateSort) {
            me.possibleSortStates.length = 2;
        }
        if (me.columns != null) {
            me.isGroupHeader = true;
            if (me.dataIndex) {
                Ext.Error.raise('Ext.grid.column.Column: Group header may not accept a dataIndex');
            }
            if ((me.width && me.width !== Ext.grid.header.Container.prototype.defaultWidth) || me.flex) {
                Ext.Error.raise('Ext.grid.column.Column: Group header does not support setting explicit widths or flexs. The group header width is calculated by the sum of its children.');
            }
            me.items = me.columns;
            me.columns = me.flex = me.width = null;
            me.cls = (me.cls || '') + ' ' + me.groupHeaderCls;

            me.sortable = me.resizable = false;
            me.align = 'center';
        } else {
            if (me.flex) {
                me.minWidth = me.minWidth || Ext.grid.plugin.HeaderResizer.prototype.minColWidth;
            }
        }
        me.addCls(Ext.baseCSSPrefix + 'column-header-align-' + me.align);


        me.deleteren = me.renderer;

        function uxrender(v, metadata, record) {
            var id = record.getId();
            v = me.dealValue(v);   //预先处理数据,
            if (Ext.isEmpty(v) || Ext.Object.isEmpty(v)) {
                return null;
            }
            if (v.length > 0 && Object.prototype.toString.call(v) === '[object Array]') {//v是数组
                var returnvalue = [];
                for (var i = 0; i < v.length; i++) {//遍历数组所有值
                    var value1 = null;
                    if ((typeof v[i] == 'object') && v[i].constructor == Object) {//子元素是对象
                        if (me.valueField) {          //有指定对象中的显示字段
                            value1 = v[i][me.valueField];
                        } else if (me.deleteren) {    //没指定显示字段时，但有deleteren自定义处理时，调用原始的渲染处理，自行定义
                            value1 = me.deleteren(v[i], record);
                        } else {
                            if (v[i].id != null || v[i]._id != null)//都没时，直接显示对象的id
                                value1 = v[i].id || v[i]._id;
                            else {
                                Ext.Msg.alert('message', "Didn't define the display field");
                            }
                        }
                    } else {
                        value1 = v[i];
                    }

                    //     处理超过显示数量时的操作
                    if (i / me.lineNumber > 0 && i % me.lineNumber == 0) {
                        value1 = "<br>" + value1;
                    }
                    returnvalue.push(value1);
                    if (!Ext.isEmpty(me.maxLineCount)) {
                        if (i == me.lineNumber * (me.maxLineCount) - 1 && v.length > me.lineNumber * me.maxLineCount) {
                            value1 = '<br>' + new Ext.Template('<a href="javascript:{handler}">' + 'More...' + '</a>').apply({
                                handler: "showContext(" + id + ",'" + me.text + "')"
                            });
                            returnvalue.push(value1)
                            break;
                        }
                    }
                }
                return returnvalue.join(me.delimiter);
            } else {                                                                            //v是其他值时
                var value2 = null;
                if ((typeof v == 'object') && v.constructor == Object) {
                    if (me.valueField) {
                        value2 = v[me.valueField];
                    } else if (me.deleteren) {
                        value2 = me.deleteren(v);
                    } else {
                        if (v[i].id != null || v[i]._id != null) value1 = v[i].id || v[i]._id;
                        else {
                            Ext.Msg.alert('message', "Didn't define the display field");
                        }
                    }
                } else {
                    value2 = v;
                }
                return value2;
            }
        };
        me.renderer = uxrender;

        renderer = me.renderer;
        if (renderer) {
            if (typeof renderer == 'string') {
                me.renderer = Ext.util.Format[renderer];
            }
            me.hasCustomRenderer = true;
        } else if (me.defaultRenderer) {
            me.scope = me;
            me.renderer = me.defaultRenderer;
        }
        me.callParent(arguments);

        listeners = {
            element: me.clickTargetName,
            click: me.onTitleElClick,
            contextmenu: me.onTitleElContextMenu,
            mouseenter: me.onTitleMouseOver,
            mouseleave: me.onTitleMouseOut,
            scope: me
        };
        if (me.resizable) {
            listeners.dblclick = me.onTitleElDblClick;
        }
        me.on(listeners);
    },
    /**
     *  自定义的数据展示格式
     * @param id 当前记录的id
     * @param title 创建窗口的名称
     */
    showContext: function (id, title) {
        var store = window.store;
        var record = store.findRecord('id', id);
        console.log(record)
    },
    /**
     * 处理初始的value，返回处理后的value，自定义处理操作
     * @param value
     * @returns {value}
     */
    dealValue: function (value) {
        return value;
    }
});
