Ext.define('Ext.ux.filter.CustomFilter', {
    extend: 'Ext.form.Panel',
    alias: 'widget.customfilter',
    alternateClassName: ['Ext.CustomFilterPanel', 'Ext.filter.CustomFilterPanel'],
    requires: ['Ext.ux.form.field.RangeField'],
    filterText: {
        reach: 'to',
        read: 'Search',
        clear: 'Clear',
        query: 'Query'
    }
    /**
     * @cfg {Number} columnCount
     */,
    bodyStyle: 'padding-top:5px',
    config: {
        columnCount: 3,
        searchAction: true,
        clearAction: true,

        searchActionHandler: Ext.emptyFn,
        autoScroll: true,
        defaults: {
            labelAlign: 'right',
            layout: 'anchor',
            width: 300,
            labelWidth: 100,
            style: 'margin-right:50px; margin-top : 5px;'
        },
        items: [],
        read: 'Search',
        clear: 'Clear',
        buttonAlign: 'left'
    },
    /* @override */
    constructor: function (config) {
        var me = this;
        initResource(me.filterText);
        config = config || {};
        config = Ext.merge({
            autoScroll: me.config.autoScroll,
            layout: {
                type: 'table',
                columns: me.config.columnCount
            },
            defaults: me.config.defaults,
            title: me.filterText.title,
            filterTemplate: {type: 'and', operators: []}
        }, config);
        me.header = {
            height: 40,
            title: me.filterText.query
        };
        me.addButton(config);
        me.callParent([config]);

    },

    /**
     * @override
     */
    initComponent: function () {
        var me = this;
        if (Ext.isEmpty(this.filterTemplate)) {
            throw new Error('filterTemplate不能为空！');
        }
        Ext.Array.each(this.items, function (item) {
                if (item.name) {
                    var operator = me.getFieldOperatorFormFilterTemplate(item.name);
                    item.operator = operator;
                    if (!item.operator) {
                        item.operator == "=";
                    } else {
                        var operator = item.operator;
                        //如果是between 转换成rangefield
                        if (operator == 'between') {
                            item.itemXType = item.xtype;
                            item.xtype = 'rangefield';
                        }
                    }
                }
            }
        );
        this.callParent();
    },

    /**
     * 加入在filter中按enter时查询
     * @param parentNode
     * @param containerIdx
     */
    onRender: function (parentNode, containerIdx) {
        var me = this;
        me.callParent(arguments);
        me.el.on("keydown", function (event, target) {
            if (event.button == 12) {
                var searchButton = me.getComponent("fieldContainer").getComponent("searchButton");
                searchButton.handler(searchButton);
            }
        });
    },


    /**
     * 增加查询按钮
     */
    addButton: function (config) {

        var me = this;

        //加入search按钮和clear按钮
        if (me.searchAction || me.clearAction) {

            var containerItems = [];

            if (me.config.searchAction) {
                containerItems.push({
                    xtype: 'button',
                    text: me.filterText.read,
                    handler: config.searchActionHandler,
                    itemId: 'searchButton',
                    iconCls: 'icon_query'
                })
            }

            if (me.config.clearAction) {
                containerItems.push({
                    xtype: 'button',
                    text: me.filterText.clear,
                    itemId: 'clearButton',
                    iconCls: 'icon_clear',
                    style: 'margin-left:15px',
                    handler: function () {
                        me.reset();
                    }
                })
            }

            config.items.push({
                xtype: 'fieldcontainer',
                width: 200,
                layout: 'hbox',
                itemId: 'fieldContainer',
                defaults: {
                    flex: 1
                },
                style: 'margin-left:60px',
                items: containerItems
            });

        }

    },


    getQuery: function () {
        var me = this, filterTemplate = Ext.clone(this.filterTemplate);
        this.items.each(function(item){
            Ext.Object.each(me.filterParams,function (key,value){
                if(key == item.name || key.split('@')[0] == item.name){
                    if(item.xtype == 'combo' || item.xtype == 'combobox' ){
                        var valueFieldName = item.valueField;
                        var modelName = item.store.model.modelName;
                        var valueType ;
                        var fields = Ext.ModelManager.getModel(modelName).getFields();
                        Ext.Array.each(fields,function(a){
                            if(a.name == valueFieldName){
                                valueType = a.type.type;
                            }
                        })
                        if(valueType == 'int'){
                            item.setValue(parseInt(value));
                        }else if(valueType == 'auto'){
                            var data = item.store.data.items;
                            Ext.Array.each(data,function(d){
                                if(d.data[valueFieldName]){
                                    var type = typeof(d.data[valueFieldName]);
                                    if(type == 'string'){
                                        item.setValue(value);
                                    }else{
                                        item.setValue(parseInt(value));
                                    }
                                }
                            })
                        }else{
                            item.setValue(value);
                        }
                    }else if(item.xtype == 'numberfield'){
                        item.setValue(parseInt(value));
                    }else if(item.xtype == 'rangefield'){
                        Ext.Object.each(me.filterParams,function(key,value){
                            if(item.items.items[0].name == key){
                                var time = Ext.Date.format(new Date(Number(value)),'Y-m-d')
                                item.items.items[0].setValue(time);
                            }else if(item.items.items[1].name == key ){
                                var time = Ext.Date.format(new Date(Number(value)),'Y-m-d')
                                item.items.items[1].setValue(time);
                            }
                        })
                    }else{
                        item.setValue(value);
                    }
                }
            })
        });
        this.items.each(function (item) {
            if (item.getValue && !Ext.isEmpty(item.getValue())) {
                var value = item.getValue();
                if (Ext.isDate(value)) {
                    value = value.getTime();
                }
                if(Ext.isArray(value)) {
                    value = value.join(',');
                }
                var name = item.name;
                me.setValueToObject(filterTemplate, name, value);
            }
        });

        //清除value值为空的带name属性的节点
        filterTemplate = me.removeNodes(filterTemplate, '$..[?(@.name && !@.value)]');
        //去除掉operators为空的根
        me.removeNodes(filterTemplate, '$..[?(@.operators && @.operators.length==0)]');
        //如果根节点为空  直接返回null
        if (filterTemplate.operators.length == 0) {
            filterTemplate = null;
        }
        return filterTemplate;
    },

    /**
     * 重置所有field的值
     */
    reset: function () {
        var that = this;
        //        this.form.reset();
        Ext.suspendLayouts();

        var me = this.form,
            fields = me.getFields().items,
            f,
            fLen = fields.length;
        //不清除已经隐藏的field的值  现阶段作为页面默认filter  不能被清除
        for (f = 0; f < fLen; f++) {
            if (!fields[f].isVisible()) {
                continue;
            }
            fields[f].reset();
            delete(that.filterParams);
        }

        Ext.resumeLayouts(true);
    },

    /**
     * 从filterTemplate中获得对应字段的查询operator
     * @param name {String} field的名称
     */
    getFieldOperatorFormFilterTemplate: function (name) {
        var me = this,
            filterTemplate = this.filterTemplate;
        if (Ext.isEmpty(filterTemplate)) {
            throw new Error('filterTemplate为空！');
        }
        var results = jsonPath(filterTemplate, '$..[?(@.name=="' + name + '")]');
        if (results === false) {
            return  'equal';
        } else {
            return results[0].type || 'equal';
        }
    },

    /**
     * 将输出值设置到filterTemplate中
     * @param name
     */
    setValueToObject: function (filterTemplate, name, value) {
        var me = this;
        //先确定是否有进行配置
        var results = jsonPath(filterTemplate, '$..[?(@.name=="' + name + '")]');
        //有配置
        if (results) {
            var object = eval('filterTemplate' + jsonPath(filterTemplate, '$..[?(@.name=="' + name + '")]', {resultType: 'PATH'})[0].substring(1));
            object.value = value;
        } else {
            //没有配置 添加到一级目录下
            filterTemplate.operators.push({
                name: name,
                type: '=',
                value: value
            });
        }
    },

    /**
     * 移除匹配到expression的节点
     * @param json {JSON} json数据
     * @param expression {String} 匹配器
     * @returns {JSON} 删除后的json数据
     */
    removeNodes: function (json, expression) {
        var paths = jsonPath(json, expression, {resultType: 'PATH'});
        var removeMap = new Ext.util.MixedCollection();

        if (paths && paths.length > 0) {
            paths = Ext.Array.sort(paths, function (a, b) {
                return a < b;
            });
            Ext.Array.each(paths, function (path) {
                var path = path.substring(1);
                var subpath = path.substring(0, path.lastIndexOf('['));
                var index = path.substring(path.lastIndexOf('[') + 1, path.lastIndexOf(']'));
                var object = eval('json' + path);
//                Ext.Array.remove(eval('json'+ subpath),object);
                var key = subpath;
                if (!removeMap.get(key)) {
                    removeMap.add(key, []);
                }
                removeMap.get(key).push(object);
            });
        }
        removeMap.eachKey(function (key) {
            var os = removeMap.get(key);
            Ext.Array.each(os, function (o) {
                Ext.Array.remove(eval('json' + key), o);
            });

        });

        return json;
    }
});